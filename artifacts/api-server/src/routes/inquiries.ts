import { clerkClient, getAuth } from "@clerk/express";
import { desc } from "drizzle-orm";
import { Router, type IRouter } from "express";
import {
  CreateInquiryBody,
  CreateInquiryResponse,
  ListInquiriesResponse,
} from "@workspace/api-zod";
import { db, inquiriesTable } from "@workspace/db";
import { sendInquiryNotification } from "../lib/email";

const router: IRouter = Router();

router.post("/inquiries", async (req, res): Promise<void> => {
  const parsed = CreateInquiryBody.safeParse(req.body);
  if (!parsed.success) {
    req.log.warn({ errors: parsed.error.message }, "Invalid cleaning enquiry");
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { consent, ...input } = parsed.data;
  if (consent !== true) {
    res.status(400).json({ error: "Privacy consent is required." });
    return;
  }

  const [inquiry] = await db
    .insert(inquiriesTable)
    .values({
      ...input,
      company: input.company ?? null,
      phone: input.phone ?? null,
      areaSqm: input.areaSqm ?? null,
      services: input.services ?? [],
      message: input.message ?? null,
    })
    .returning();

  try {
    const delivery = await sendInquiryNotification(inquiry);
    if (delivery === "not_configured") {
      req.log.warn(
        "Enquiry saved, but email notifications are not configured",
      );
    }
  } catch (error) {
    req.log.warn(
      { err: error },
      "Enquiry saved, but email notification delivery failed",
    );
  }

  res.status(201).json(CreateInquiryResponse.parse(inquiry));
});

router.get("/inquiries", async (req, res): Promise<void> => {
  const { userId } = getAuth(req);
  if (!userId) {
    res.status(401).json({ error: "Sign in is required." });
    return;
  }

  const configuredAdmin = process.env.ADMIN_EMAIL?.trim().toLocaleLowerCase();
  if (!configuredAdmin) {
    req.log.error("ADMIN_EMAIL is not configured");
    res.status(503).json({ error: "Admin access is not configured." });
    return;
  }

  let user;
  try {
    user = await clerkClient.users.getUser(userId);
  } catch (error) {
    req.log.error({ err: error }, "Could not verify administrator account");
    res.status(503).json({ error: "Administrator account could not be verified." });
    return;
  }

  const verifiedAdminEmail = user.emailAddresses.some(
    (address) =>
      address.verification?.status === "verified" &&
      address.emailAddress.toLocaleLowerCase() === configuredAdmin,
  );
  if (!verifiedAdminEmail) {
    res.status(403).json({ error: "Administrator access is required." });
    return;
  }

  const inquiries = await db
    .select({
      id: inquiriesTable.id,
      firstName: inquiriesTable.firstName,
      lastName: inquiriesTable.lastName,
      company: inquiriesTable.company,
      phone: inquiriesTable.phone,
      email: inquiriesTable.email,
      propertyType: inquiriesTable.propertyType,
      location: inquiriesTable.location,
      areaSqm: inquiriesTable.areaSqm,
      frequency: inquiriesTable.frequency,
      services: inquiriesTable.services,
      message: inquiriesTable.message,
      createdAt: inquiriesTable.createdAt,
    })
    .from(inquiriesTable)
    .orderBy(desc(inquiriesTable.createdAt), desc(inquiriesTable.id));

  res.json(ListInquiriesResponse.parse(inquiries));
});

export default router;
