import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ClerkProvider, SignIn, SignUp } from '@clerk/react';
import { publishableKeyFromHost } from '@clerk/react/internal';
import { shadcn } from '@clerk/themes';
import { Route, Switch, Link, useLocation, Router as WouterRouter } from 'wouter';
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Building2, CalendarDays, Check, Clock3, DoorOpen, Droplets,
  FileCheck2, HeartHandshake, Leaf, Menu, MessageCircle, MoveHorizontal, Phone, ShieldCheck,
  Sparkles, SprayCan, Stethoscope, X, Users, Warehouse, GlassWater, Brush, MapPin, Mail, Plus, Minus, Send,
} from 'lucide-react';
import { useCreateInquiry, useListInquiries, getListInquiriesQueryKey } from '@workspace/api-client-react';
import type { Inquiry, InquiryInput } from '@workspace/api-client-react';

const queryClient = new QueryClient();
const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');
const clerkPubKey = publishableKeyFromHost(window.location.hostname, import.meta.env.VITE_CLERK_PUBLISHABLE_KEY);
const clerkProxyUrl = import.meta.env.VITE_CLERK_PROXY_URL;
const stripBase = (path: string) => basePath && path.startsWith(basePath) ? path.slice(basePath.length) || '/' : path;

// Site content is intentionally centralized for straightforward editing.
const BUSINESS = {
  name: 'Klarraum Gebäudereinigung',
  shortName: 'Klarraum',
  city: 'Berlin', // Explicitly editable location placeholder.
  areaLabel: 'Berlin und Umgebung',
  address: 'Musterstraße 24, 10115 Berlin',
  phoneDisplay: '+49 30 555 01 82',
  phoneLink: '+49305550182',
  whatsapp: '49305550182',
  email: 'hallo@klarraum-berlin.de',
  hours: 'Mo–Fr, 08:00–18:00 Uhr',
  serviceAreas: ['Mitte', 'Charlottenburg', 'Kreuzberg', 'Friedrichshain', 'Prenzlauer Berg', 'Schöneberg', 'Neukölln', 'Wedding'],
  company: 'Klarraum Gebäudereinigung',
  contactNote: 'Berlin als Einsatzgebiet sowie Kontakt- und Standortangaben sind editierbare Demo-Platzhalter und vor Veröffentlichung zu ersetzen.',
};
const SERVICE_LIST = [
  { slug: 'unterhaltsreinigung', title: 'Unterhaltsreinigung', short: 'Regelmäßige Pflege für Büros und Arbeitswelten.', detail: 'Saubere Arbeitsplätze, gepflegte Gemeinschaftsflächen und verlässliche Abläufe – abgestimmt auf Ihren Betrieb und Ihre Nutzungszeiten.', icon: SprayCan, image: '/images/office-care.jpg', bullets: ['Individuelle Reinigungspläne', 'Flexible Intervalle und Einsatzzeiten', 'Dokumentierte Leistungsübersicht'] },
  { slug: 'buero-reinigung', title: 'Büroreinigung', short: 'Ein klarer Arbeitsplatz. Tag für Tag.', detail: 'Vom einzelnen Büro bis zur zusammenhängenden Fläche: Wir stimmen Umfang und Rhythmus direkt mit Ihrem Team ab.', icon: Building2, image: '/images/hero-office.jpg', bullets: ['Arbeitsplätze und Besprechungsräume', 'Küchen- und Sanitärbereiche', 'Diskrete Durchführung'] },
  { slug: 'glasreinigung', title: 'Glas- & Fensterreinigung', short: 'Klare Sicht für Fenster und Glasflächen.', detail: 'Glasflächen, Trennwände und Eingangsbereiche werden materialgerecht gereinigt – mit einem sicheren Blick für Details.', icon: GlassWater, image: '/images/stairwell.jpg', bullets: ['Innen- und Außenverglasung', 'Glastrennwände und Eingänge', 'Termin nach Ihrem Bedarf'] },
  { slug: 'grundreinigung', title: 'Grundreinigung', short: 'Gründlich bis in die Ecken und Kanten.', detail: 'Wenn eine Fläche einen frischen Start braucht, planen wir eine intensive Reinigung passend zu Material, Zustand und Nutzung.', icon: Sparkles, image: '/images/floor-care.jpg', bullets: ['Bedarfsgerechter Leistungsumfang', 'Geeignete Verfahren je Oberfläche', 'Vor-Ort-Besichtigung möglich'] },
  { slug: 'bodenpflege', title: 'Bodenpflege', short: 'Schutz und Pflege für stark genutzte Böden.', detail: 'Bodenbeläge erhalten eine passende Pflege und Reinigung, die Alltagsspuren reduziert und den Werterhalt unterstützt.', icon: Brush, image: '/images/floor-care.jpg', bullets: ['Stein, PVC und textile Beläge', 'Maschinelle und manuelle Verfahren', 'Pflegeplan passend zur Nutzung'] },
  { slug: 'bauendreinigung', title: 'Bau- & Endreinigung', short: 'Bezugsfertige Flächen nach Umbau und Ausbau.', detail: 'Nach Bauarbeiten beseitigen wir Staub, Rückstände und Schutzfolien und machen Räume bereit für die nächste Nutzung.', icon: Warehouse, image: '/images/stairwell.jpg', bullets: ['Baugrob- und Baufeinreinigung', 'Flächen und Oberflächen im Blick', 'Abstimmung mit Bauzeiten'] },
  { slug: 'praxisreinigung', title: 'Praxisreinigung', short: 'Sorgfalt für sensible Räume und Abläufe.', detail: 'Reinigung von Praxis- und Behandlungsbereichen nach gemeinsam definierten Anforderungen und klar abgestimmten Routinen.', icon: Stethoscope, image: '/images/office-care.jpg', bullets: ['Abläufe passend zum Praxisbetrieb', 'Sorgfältige Bereichsplanung', 'Vertraulicher Umgang vor Ort'] },
  { slug: 'treppenhausreinigung', title: 'Treppenhausreinigung', short: 'Gepflegte Eingänge, Etagen und Treppen.', detail: 'Ein sauberer erster Eindruck für Gebäude und Gemeinschaftsflächen – regelmäßig oder nach individuellem Anlass.', icon: DoorOpen, image: '/images/stairwell.jpg', bullets: ['Treppen, Handläufe und Eingänge', 'Abgestimmter Reinigungsrhythmus', 'Für Gewerbe und Verwaltung'] },
];
const TRUST = [
  { icon: ShieldCheck, title: 'Persönliche Abstimmung', text: 'Abläufe passend zu Ihrem Objekt' },
  { icon: CalendarDays, title: 'Planbare Einsätze', text: 'Zeiten nach Ihrem Betriebsalltag' },
  { icon: Leaf, title: 'Bewusst reinigen', text: 'Material und Mittel im Blick' },
  { icon: HeartHandshake, title: 'Fester Kontakt', text: 'Direkte Kommunikation statt Umwege' },
];
const PORTFOLIO = [
  { title: 'Arbeitswelt mit Weitblick', category: 'Büro', image: '/images/hero-office.jpg', label: 'Büroreinigung' },
  { title: 'Besprechungsraum, klar bereit', category: 'Büro', image: '/images/office-care.jpg', label: 'Unterhaltsreinigung' },
  { title: 'Bodenpflege im Eingangsbereich', category: 'Boden', image: '/images/floor-care.jpg', label: 'Bodenpflege' },
  { title: 'Ein ruhiger Weg nach oben', category: 'Gebäude', image: '/images/stairwell.jpg', label: 'Treppenhaus' },
];
const FAQ = [
  ['Welche Objekte reinigen Sie?', 'Wir betreuen gewerblich genutzte Flächen wie Büros, Praxen, Treppenhäuser und weitere Arbeitsbereiche. Umfang und Rhythmus stimmen wir individuell mit Ihnen ab.'],
  ['Wie wird ein Angebot erstellt?', 'Nach einem kurzen Gespräch klären wir Objekt, Fläche, Nutzungszeiten und gewünschte Leistungen. Bei Bedarf vereinbaren wir eine Besichtigung.'],
  ['Kann die Reinigung außerhalb der Geschäftszeiten stattfinden?', 'Ja, mögliche Einsatzzeiten besprechen wir gemeinsam und richten sie soweit möglich an Ihrem Betrieb aus.'],
  ['Wie flexibel sind die Reinigungsintervalle?', 'Ob regelmäßige Unterhaltsreinigung oder einmaliger Einsatz: Wir erstellen einen Vorschlag, der zum tatsächlichen Bedarf passt.'],
  ['Welche Gebiete bedienen Sie?', `Der aktuelle Demo-Einsatzbereich ist ${BUSINESS.areaLabel}. Bitte fragen Sie Ihren konkreten Standort direkt an.`],
  ['Sind die Preisangaben verbindlich?', 'Nein. Der Rechner liefert eine unverbindliche Orientierung anhand editierbarer Richtwerte. Ein verbindliches Angebot erstellen wir erst nach Abstimmung der Anforderungen.'],
];
const ESTIMATE = {
  baseRate: 0.48,
  frequencyFactors: { '1x wöchentlich': 1, '2x wöchentlich': 1.75, '3x wöchentlich': 2.45, '5x wöchentlich': 3.8 },
  objectFactors: { Büro: 1, Praxis: 1.18, Gewerbefläche: 1.08, Treppenhaus: 0.72 },
  minMonthly: 145,
};
const euro = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });

function Brand({ light = false }: { light?: boolean }) {
  return <Link href="/" className="brand" data-testid="link-brand">
    <span className="brand-mark"><Droplets size={21} strokeWidth={2.2} /></span>
    <span><span className="brand-name" style={light ? { color: 'white' } : undefined}>{BUSINESS.shortName}</span><span className="brand-sub" style={light ? { color: '#b7d1c8' } : undefined}>Gebäudereinigung</span></span>
  </Link>;
}

function Meta({ title = 'Klarraum Gebäudereinigung | Klarer Raum für Berlin', description = 'Professionelle Gebäudereinigung für Unternehmen in Berlin. Persönlich abgestimmt, verlässlich geplant. Unverbindliches Angebot anfragen.' }: { title?: string; description?: string }) {
  useEffect(() => {
    document.title = title;
    let desc = document.querySelector('meta[name="description"]');
    if (!desc) { desc = document.createElement('meta'); desc.setAttribute('name', 'description'); document.head.appendChild(desc); }
    desc.setAttribute('content', description);
  }, [title, description]);
  return null;
}

function Schema() {
  useEffect(() => {
    const el = document.createElement('script');
    el.type = 'application/ld+json';
    el.id = 'klarraum-localbusiness';
    el.textContent = JSON.stringify({
      '@context': 'https://schema.org', '@type': 'CleaningService', name: BUSINESS.name, description: 'Professionelle Gebäudereinigung für Unternehmen.', telephone: BUSINESS.phoneDisplay,
      email: BUSINESS.email, address: { '@type': 'PostalAddress', streetAddress: BUSINESS.address, addressLocality: BUSINESS.city, addressCountry: 'DE' },
      areaServed: BUSINESS.areaLabel, openingHours: 'Mo-Fr 08:00-18:00',
    });
    document.head.appendChild(el);
    return () => el.remove();
  }, []);
  return null;
}

function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return <>
    <div className="topbar"><div className="container topbar-inner"><span>Gebäudereinigung für Unternehmen · {BUSINESS.areaLabel}</span><div className="topbar-links"><a href={`tel:${BUSINESS.phoneLink}`} data-testid="link-top-phone"><Phone size={12} />{BUSINESS.phoneDisplay}</a><span><Clock3 size={12} />{BUSINESS.hours}</span></div></div></div>
    <header className="navbar"><div className="container nav-inner">
      <Brand />
      <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="Hauptnavigation">
        <a href="/#leistungen" onClick={close} data-testid="link-nav-services">Leistungen</a><a href="/#referenzen" onClick={close} data-testid="link-nav-projects">Einblicke</a><a href="/#unternehmen" onClick={close} data-testid="link-nav-about">Über uns</a><a href="/#faq" onClick={close} data-testid="link-nav-faq">FAQ</a>
      </nav>
      <div className="nav-actions"><a className="button" href="/#kontakt" data-testid="link-nav-contact">Angebot anfragen <ArrowUpRight size={15} /></a><button className="menu-toggle" aria-label={open ? 'Menü schließen' : 'Menü öffnen'} aria-expanded={open} onClick={() => setOpen(!open)} data-testid="button-menu"><Menu size={24} /></button></div>
    </div></header>
  </>;
}

function Footer() {
  return <footer className="site-footer"><div className="container">
    <div className="footer-grid">
      <div><Brand light /><p>Gewerbliche Reinigung, die mitdenkt. Persönlich geplant für Unternehmen in {BUSINESS.city}.</p><span style={{ color: '#8ea7a7', fontSize: 10 }}>{BUSINESS.contactNote}</span></div>
      <div className="footer-col"><strong>Leistungen</strong>{SERVICE_LIST.slice(0, 4).map(s => <Link key={s.slug} href={`/leistungen/${s.slug}`} data-testid={`link-footer-service-${s.slug}`}>{s.title}</Link>)}</div>
      <div className="footer-col"><strong>Kontakt</strong><a href={`tel:${BUSINESS.phoneLink}`} data-testid="link-footer-phone">{BUSINESS.phoneDisplay}</a><a href={`mailto:${BUSINESS.email}`} data-testid="link-footer-email">{BUSINESS.email}</a><span>{BUSINESS.hours}</span><span>{BUSINESS.address}</span></div>
      <div className="footer-col"><strong>Gut zu wissen</strong><Link href="/impressum" data-testid="link-impressum">Impressum</Link><Link href="/datenschutz" data-testid="link-privacy">Datenschutz</Link><a href="/sitemap.xml" data-testid="link-sitemap">Sitemap</a><Link href="/admin" data-testid="link-admin">Admin</Link></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} {BUSINESS.name}. Alle Angaben sind Demo-Platzhalter.</span><span><Link href="/impressum">Impressum</Link><Link href="/datenschutz">Datenschutz</Link></span></div>
  </div></footer>;
}

function CookieConsent() {
  const [visible, setVisible] = useState(() => !localStorage.getItem('klarraum-cookie-choice'));
  const choose = (value: string) => { localStorage.setItem('klarraum-cookie-choice', value); setVisible(false); };
  if (!visible) return null;
  return <aside className="cookie-banner" role="dialog" aria-labelledby="cookie-title" data-testid="dialog-cookie-consent"><h3 id="cookie-title">Ihre Privatsphäre zählt.</h3><p>Diese Website nutzt notwendige Speicherfunktionen für Einstellungen. Optionale Tracking-Cookies werden hier nicht eingesetzt.</p><div className="cookie-actions"><button className="button" onClick={() => choose('necessary')} data-testid="button-cookie-accept">Nur notwendige</button><button className="button button-outline" onClick={() => choose('all')} data-testid="button-cookie-settings">Verstanden</button></div></aside>;
}

function LeadForm() {
  const createInquiry = useCreateInquiry();
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    const input: InquiryInput = {
      firstName: String(values.get('firstName') || '').trim(),
      lastName: String(values.get('lastName') || '').trim(),
      company: String(values.get('company') || '').trim() || undefined,
      phone: String(values.get('phone') || '').trim() || undefined,
      email: String(values.get('email') || '').trim(),
      propertyType: String(values.get('propertyType') || ''),
      location: String(values.get('location') || '').trim(),
      areaSqm: Number(values.get('areaSqm')) || undefined,
      frequency: String(values.get('frequency') || ''),
      services: values.getAll('services').map(String),
      message: String(values.get('message') || '').trim() || undefined,
      consent: true,
    };
    setMessage('');
    createInquiry.mutate({ data: input }, {
      onSuccess: () => { queryClient.invalidateQueries({ queryKey: getListInquiriesQueryKey() }); setSubmitted(true); setMessage('Vielen Dank. Ihre Anfrage wurde übermittelt. Wir melden uns persönlich bei Ihnen.'); form.reset(); },
      onError: () => setMessage('Ihre Anfrage konnte gerade nicht gesendet werden. Bitte versuchen Sie es erneut oder rufen Sie uns an.'),
    });
  };
  return <form className="lead-form" onSubmit={submit} data-testid="form-inquiry">
    <div><label htmlFor="firstName">Vorname *</label><input id="firstName" name="firstName" autoComplete="given-name" required maxLength={100} data-testid="input-first-name" /></div>
    <div><label htmlFor="lastName">Nachname *</label><input id="lastName" name="lastName" autoComplete="family-name" required maxLength={100} data-testid="input-last-name" /></div>
    <div><label htmlFor="company">Unternehmen</label><input id="company" name="company" autoComplete="organization" maxLength={200} data-testid="input-company" /></div>
    <div><label htmlFor="phone">Telefon</label><input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={50} data-testid="input-phone" /></div>
    <div className="full"><label htmlFor="email">Geschäftliche E-Mail *</label><input id="email" name="email" type="email" autoComplete="email" required maxLength={254} data-testid="input-email" /></div>
    <div><label htmlFor="propertyType">Objektart *</label><select id="propertyType" name="propertyType" required defaultValue="" data-testid="select-property-type"><option value="" disabled>Bitte auswählen</option><option>Büro</option><option>Praxis</option><option>Gewerbefläche</option><option>Treppenhaus</option><option>Sonstiges</option></select></div>
    <div><label htmlFor="location">Standort / PLZ *</label><input id="location" name="location" required maxLength={200} placeholder="z. B. 10115 Berlin" data-testid="input-location" /></div>
    <div><label htmlFor="areaSqm">Fläche in m²</label><input id="areaSqm" name="areaSqm" type="number" min="1" max="1000000" inputMode="numeric" placeholder="z. B. 240" data-testid="input-area" /></div>
    <div><label htmlFor="frequency">Häufigkeit *</label><select id="frequency" name="frequency" required defaultValue="" data-testid="select-frequency"><option value="" disabled>Bitte auswählen</option><option>Einmalig</option><option>1x wöchentlich</option><option>2x wöchentlich</option><option>3x wöchentlich</option><option>5x wöchentlich</option></select></div>
    <div className="full"><label htmlFor="services">Gewünschte Leistungen</label><select id="services" name="services" defaultValue="Unterhaltsreinigung" data-testid="select-service"><option>Unterhaltsreinigung</option>{SERVICE_LIST.map(s => <option key={s.slug}>{s.title}</option>)}</select></div>
    <div className="full"><label htmlFor="message">Was sollten wir wissen?</label><textarea id="message" name="message" maxLength={5000} placeholder="Beschreiben Sie kurz Ihre Anforderungen." data-testid="input-message" /></div>
    <label className="checkbox-row full"><input name="consent" type="checkbox" required data-testid="checkbox-consent" /><span>Ich habe die <Link href="/datenschutz" style={{ textDecoration: 'underline' }}>Datenschutzhinweise</Link> gelesen und bin mit der Verarbeitung meiner Angaben zur Bearbeitung dieser Anfrage einverstanden. *</span></label>
    {message && <div className="form-status" role="status" data-testid={submitted ? 'status-inquiry-success' : 'status-inquiry-error'} style={submitted ? undefined : { color: '#a33' }}>{message}</div>}
    <div className="full"><button className="button" type="submit" disabled={createInquiry.isPending} data-testid="button-submit-inquiry">{createInquiry.isPending ? 'Wird gesendet …' : <>Unverbindlich anfragen <Send size={15} /></>}</button></div>
  </form>;
}

function EstimateCalculator() {
  const [area, setArea] = useState(260);
  const [frequency, setFrequency] = useState<keyof typeof ESTIMATE.frequencyFactors>('2x wöchentlich');
  const [type, setType] = useState('Büro');
  const estimate = useMemo(() => Math.max(ESTIMATE.minMonthly, Math.round(area * ESTIMATE.baseRate * ESTIMATE.frequencyFactors[frequency] * ESTIMATE.objectFactors[type as keyof typeof ESTIMATE.objectFactors] / 5) * 5), [area, frequency, type]);
  return <div className="estimate-card" data-testid="panel-estimate">
    <div className="estimate-field"><label htmlFor="estimate-area">Reinigungsfläche · <span data-testid="text-estimate-area">{area} m²</span></label><input id="estimate-area" type="range" min="50" max="1500" step="10" value={area} onChange={e => setArea(Number(e.target.value))} data-testid="range-estimate-area" /></div>
    <div className="estimate-field"><label htmlFor="estimate-frequency">Reinigungsrhythmus</label><select id="estimate-frequency" value={frequency} onChange={e => setFrequency(e.target.value as keyof typeof ESTIMATE.frequencyFactors)} data-testid="select-estimate-frequency">{Object.keys(ESTIMATE.frequencyFactors).map(f => <option key={f}>{f}</option>)}</select></div>
    <div className="estimate-field"><label htmlFor="estimate-type">Objektart</label><select id="estimate-type" value={type} onChange={e => setType(e.target.value)} data-testid="select-estimate-type">{Object.keys(ESTIMATE.objectFactors).map(f => <option key={f}>{f}</option>)}</select></div>
    <div className="estimate-result"><div><span>Unverbindliche Orientierung</span><strong data-testid="text-estimate-price">ca. {euro.format(estimate)} / Monat</strong></div><ArrowUpRight size={22} /></div>
    <p style={{ color: '#65736d', fontSize: 11, margin: '0 0 18px' }}>Richtwert, kein Angebot. Der Preis hängt von Umfang, Nutzung und gewünschter Leistung ab.</p><a className="button" href="/#kontakt" data-testid="link-estimate-contact">Angebot abstimmen <ArrowRight size={15} /></a>
  </div>;
}

function BeforeAfter() {
  const [position, setPosition] = useState(52);
  return <div className="slider-wrap" data-testid="slider-before-after">
    <img className="slider-img slider-after" src="/images/hero-office.jpg" alt="Illustratives Beispiel einer gereinigten Bürofläche" />
    <div className="slider-before-mask" style={{ width: `${position}%` }}><img src="/images/hero-office.jpg" alt="" /></div>
    <span className="slider-label left">Vorher · Beispiel</span><span className="slider-label right">Nachher · Beispiel</span>
    <div className="slider-handle" style={{ left: `${position}%` }} aria-hidden="true"><MoveHorizontal size={19} /></div>
    <input className="range-accessible" aria-label="Vorher-Nachher-Bildvergleich verschieben" type="range" min="0" max="100" value={position} onChange={e => setPosition(Number(e.target.value))} data-testid="range-before-after" />
  </div>;
}

function Portfolio() {
  const [filter, setFilter] = useState('Alle');
  const [active, setActive] = useState<(typeof PORTFOLIO)[number] | null>(null);
  useEffect(() => {
    if (!active) return;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') setActive(null); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [active]);
  const filters = ['Alle', 'Büro', 'Boden', 'Gebäude'];
  const items = filter === 'Alle' ? PORTFOLIO : PORTFOLIO.filter(x => x.category === filter);
  return <>
    <div className="filters" role="group" aria-label="Referenzen filtern">{filters.map(f => <button key={f} className={`filter-btn ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)} aria-pressed={filter === f} data-testid={`button-filter-${f.toLowerCase()}`}>{f}</button>)}</div>
    <div className="portfolio-grid">{items.map((item, i) => <button className="portfolio-card" key={item.title} onClick={() => setActive(item)} aria-label={`${item.title} vergrößern`} data-testid={`card-portfolio-${i}`}><img src={item.image} alt={item.title} /><span className="portfolio-caption"><span>{item.label} · Beispiel</span><strong>{item.title}</strong></span></button>)}</div>
    <span className="disclaimer">Illustrative Projektmotive – keine Kundennachweise.</span>
    {active && <div className="lightbox" role="dialog" aria-modal="true" aria-label={active.title} onClick={() => setActive(null)} data-testid="dialog-portfolio-lightbox"><button className="lightbox-close" onClick={() => setActive(null)} aria-label="Schließen" data-testid="button-close-lightbox"><X size={28} /></button><img src={active.image} alt={active.title} onClick={e => e.stopPropagation()} /></div>}
  </>;
}

function Faq() {
  const [active, setActive] = useState<number | null>(0);
  return <div className="faq-list">{FAQ.map(([q, a], i) => <div className="faq-item" key={q}><button className="faq-question" aria-expanded={active === i} aria-controls={`faq-answer-${i}`} onClick={() => setActive(active === i ? null : i)} data-testid={`button-faq-${i}`}><span>{q}</span>{active === i ? <Minus size={18} /> : <Plus size={18} />}</button>{active === i && <div className="faq-answer" id={`faq-answer-${i}`} data-testid={`text-faq-answer-${i}`}>{a}</div>}</div>)}</div>;
}

function Home() {
  return <div className="site-shell"><Meta /><Schema /><Header />
    <main>
      <section className="hero"><div className="container hero-grid"><div className="hero-copy"><span className="eyebrow">Gebäudereinigung · {BUSINESS.city}</span><h1>Klarer Raum.<br /><em>Klarer Kopf.</em></h1><p>Professionelle Reinigung für Arbeitswelten, in denen Menschen gern ankommen. Präzise geplant. Persönlich betreut.</p><div className="hero-ctas"><a className="button" href="/#kontakt" data-testid="link-hero-quote">Kostenloses Angebot anfragen <ArrowRight size={16} /></a><a className="button button-outline" href={`tel:${BUSINESS.phoneLink}`} data-testid="link-hero-call"><Phone size={15} /> Direkt anrufen</a></div><div className="hero-note"><i /> Für Büros, Praxen und Gewerbe in {BUSINESS.areaLabel}</div></div><div className="hero-visual"><img className="hero-image" src="/images/hero-office.jpg" alt="Heller Büroraum mit gepflegtem Steinboden in einer Berliner Gewerbeimmobilie" data-testid="img-hero" /><div className="hero-stamp"><strong>Ein klarer Anspruch. Für jeden Raum.</strong><span>Reinigung mit Überblick</span></div><span className="hero-index">01 — 08 / KLARRAUM</span></div></div></section>
      <section className="trust-strip" aria-label="Unser Anspruch"><div className="container trust-grid">{TRUST.map((item, i) => { const Icon = item.icon; return <div className="trust-item" key={item.title} data-testid={`trust-indicator-${i}`}><span className="trust-icon"><Icon size={18} /></span><div><strong>{item.title}</strong><span>{item.text}</span></div></div>; })}</div><div className="container" style={{ fontSize: 9, color: '#84928a', padding: '0 0 10px' }}>Editierbare Vertrauenshinweise – vor Veröffentlichung anhand der tatsächlichen Arbeitsweise bestätigen.</div></section>
      <section className="section service-section" id="leistungen"><div className="container"><div className="section-heading"><span className="eyebrow">Was wir übernehmen</span><h2>Die passende Pflege<br />für Ihren Betrieb.</h2><p>Ein verlässliches Ergebnis beginnt mit einem Plan, der zum Objekt passt. Gemeinsam definieren wir, was wirklich gebraucht wird.</p></div><div className="service-grid">{SERVICE_LIST.map((s, i) => { const Icon = s.icon; return <Link href={`/leistungen/${s.slug}`} className="service-card" key={s.slug} data-testid={`card-service-${s.slug}`}><span className="service-num">0{i + 1} / 08</span><Icon className="service-icon" size={25} strokeWidth={1.6} /><h3>{s.title}</h3><p>{s.short}</p><ArrowUpRight className="service-arrow" size={17} /></Link>; })}</div></div></section>
      <section className="section split-section"><div className="container split-grid"><div className="section-heading"><span className="eyebrow" style={{ color: '#8fd0b2' }}>Der Unterschied liegt im Ablauf</span><h2>Weniger Aufwand.<br />Mehr Klarheit.</h2><p>Reinigung soll Ihren Alltag leichter machen. Deshalb setzen wir auf abgestimmte Leistung statt pauschaler Versprechen.</p></div><div className="compare-list">{[['Unklare Absprachen', 'Leistungsumfang und Zeiten gemeinsam festlegen'], ['Unpersönliche Übergaben', 'Ein direkter Kontakt für Ihr Objekt'], ['Unpassende Routinen', 'Intervalle nach Nutzung und tatsächlichem Bedarf']].map(([old, solution], i) => <div className="compare-row" key={old}><div><span className="compare-label">Oft erlebt</span><strong>{old}</strong><p>Wenn Details offenbleiben, wird es im Alltag kompliziert.</p></div><ArrowRight className="arrow" size={21} /><div><span className="compare-label">Klarraum-Ansatz</span><strong>{solution}</strong><p>Übersichtlich geplant und gemeinsam nachjustiert.</p></div></div>)}</div></div></section>
      <section className="section portfolio-section" id="referenzen"><div className="container"><div className="portfolio-top"><div className="section-heading"><span className="eyebrow">Einblicke</span><h2>Räume mit Ruhe<br />und Struktur.</h2><p>Ein Eindruck davon, wie gepflegte Arbeitsumgebungen wirken können.</p></div></div><Portfolio /></div></section>
      <section className="section before-section"><div className="container before-grid"><div className="before-copy"><span className="eyebrow">Im direkten Vergleich</span><h2>Der Blick fürs Detail macht den Unterschied.</h2><p>Bewegen Sie den Regler und entdecken Sie ein beispielhaftes Reinigungsergebnis. Das Motiv ist illustrativ und stellt keinen dokumentierten Kundenauftrag dar.</p><span className="disclaimer">Illustratives Vorher-Nachher-Beispiel</span></div><BeforeAfter /></div></section>
      <section className="section reviews-section"><div className="container reviews-grid"><div className="section-heading"><span className="eyebrow">Was Zusammenarbeit bedeuten soll</span><h2>Gute Arbeit spricht für sich.</h2><p>Wir bauen Vertrauen im täglichen Miteinander auf – transparent, ansprechbar und ohne erfundene Versprechen.</p><span className="disclaimer">Kundenstimmen werden nach Freigabe ergänzt.</span></div><div className="review-note"><span className="review-mark">„</span><p>Hier ist Platz für eine echte Rückmeldung aus einer Zusammenarbeit – nach schriftlicher Freigabe durch die betreffende Person.</p><span>Rezensionsplatzhalter · keine Kundenbewertung</span></div></div></section>
      <section className="section estimate-section" id="rechner"><div className="container estimate-grid"><div><span className="eyebrow" style={{ color: '#8fd0b2' }}>Erste Orientierung</span><h2>Was braucht Ihre Fläche?</h2><p>Ein paar Eckdaten genügen für einen unverbindlichen Richtwert. Für ein konkretes Angebot sprechen wir über die Anforderungen vor Ort.</p><div style={{ marginTop: 24, display: 'flex', gap: 11, alignItems: 'center', color: '#c0d0cd', fontSize: 12 }}><FileCheck2 size={18} /> Individuell statt von der Stange</div></div><EstimateCalculator /></div></section>
      <section className="section process-section"><div className="container"><div className="section-heading"><span className="eyebrow">So starten wir</span><h2>Drei Schritte zu mehr Klarheit.</h2><p>Direkt, übersichtlich und gemeinsam abgestimmt.</p></div><div className="process-grid">{[['01', 'Anforderungen verstehen', 'Wir klären Fläche, Nutzung, Zeiten und Ihre Prioritäten.'], ['02', 'Passenden Plan erstellen', 'Sie erhalten einen nachvollziehbaren Vorschlag und ein Angebot.'], ['03', 'Verlässlich umsetzen', 'Wir stimmen den Start ab und bleiben für Anpassungen erreichbar.']].map(([num, title, text]) => <article className="process-step" key={num}><span className="num">{num} / START</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="section about-section" id="unternehmen"><div className="container about-grid"><img className="about-image" src="/images/stairwell.jpg" alt="Helles Treppenhaus einer Gewerbeimmobilie" data-testid="img-about" /><div className="about-copy"><span className="eyebrow">Über Klarraum</span><h2>Ein gutes Gefühl beginnt am Eingang.</h2><p>Klarraum steht für Gebäudereinigung mit persönlicher Abstimmung und einem Blick für die Details. Wir wollen Arbeitsräume schaffen, in denen sich Teams und Gäste willkommen fühlen.</p><p>Als lokal ausgerichteter Dienstleister möchten wir nah an den Objekten und den Menschen arbeiten, die sie nutzen. Unser Anspruch: klare Absprachen und eine sorgfältige Umsetzung.</p><div className="team-placeholder"><Users size={18} style={{ verticalAlign: 'middle', marginRight: 9, color: 'var(--forest)' }} />Teamvorstellung und Unternehmensgeschichte folgen nach redaktioneller Freigabe.</div></div></div></section>
      <section className="section area-section" id="einsatzgebiet"><div className="container area-grid"><div className="section-heading"><span className="eyebrow">Vor Ort für Sie</span><h2>In Berlin zu Hause.</h2><p>Unser Einsatzgebiet ist aktuell als Berlin-Platzhalter angelegt. Den konkreten Standort und die verfügbaren Bezirke stimmen wir gern mit Ihnen ab.</p><div className="districts">{BUSINESS.serviceAreas.map(area => <span key={area} data-testid={`area-${area.toLowerCase().replaceAll(' ', '-')}`}>{area}</span>)}</div><span className="disclaimer">{BUSINESS.contactNote}</span></div><div className="area-map" role="img" aria-label={`Schematische Kartenplatzhalter für ${BUSINESS.areaLabel}`} data-testid="map-placeholder"><div className="map-card"><MapPin size={16} style={{ verticalAlign: 'middle', marginRight: 8, color: 'var(--forest)' }} />{BUSINESS.areaLabel}</div></div></div></section>
      <section className="section faq-section" id="faq"><div className="container faq-grid"><div className="section-heading"><span className="eyebrow">Häufig gefragt</span><h2>Gut zu wissen.</h2><p>Sie haben eine andere Frage? Wir nehmen uns Zeit für Ihr Anliegen.</p><a className="button button-outline" href={`mailto:${BUSINESS.email}`} data-testid="link-faq-email">Frage stellen <ArrowUpRight size={15} /></a></div><Faq /></div></section>
      <section className="section contact-section" id="kontakt"><div className="container contact-grid"><div className="contact-copy"><span className="eyebrow">Der nächste Schritt</span><h2>Erzählen Sie uns von Ihrem Raum.</h2><p>Ein paar Eckdaten helfen uns, gezielt zu antworten. Ihre Anfrage ist unverbindlich.</p><div className="contact-direct"><a href={`tel:${BUSINESS.phoneLink}`} data-testid="link-contact-call"><Phone size={17} />{BUSINESS.phoneDisplay}</a><a href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent('Guten Tag, ich interessiere mich für eine Reinigungsleistung.')}`} target="_blank" rel="noreferrer" data-testid="link-contact-whatsapp"><MessageCircle size={17} />Per WhatsApp schreiben</a><a href={`mailto:${BUSINESS.email}`} data-testid="link-contact-email"><Mail size={17} />{BUSINESS.email}</a><span><Clock3 size={17} />{BUSINESS.hours}</span></div><span className="disclaimer">{BUSINESS.contactNote}</span></div><LeadForm /></div></section>
    </main><Footer /><CookieConsent /></div>;
}

function ServiceDetail({ params }: { params: { slug?: string } }) {
  const item = SERVICE_LIST.find(s => s.slug === params.slug);
  if (!item) return <NotFound />;
  const Icon = item.icon;
  return <div className="site-shell"><Meta title={`${item.title} in ${BUSINESS.city} | Klarraum`} description={item.detail} /><Header /><main><section className="detail-hero"><div className="container"><Link href="/#leistungen" className="eyebrow" style={{ color: '#a6d8bf' }} data-testid="link-back-services"><ArrowLeft size={14} /> Alle Leistungen</Link><h1>{item.title}<br />in {BUSINESS.city}.</h1><p>{item.detail}</p><a href="/#kontakt" className="button button-light" data-testid="link-service-quote">Leistung anfragen <ArrowRight size={15} /></a></div></section><section className="section"><div className="container service-detail-grid"><div><span className="eyebrow">Sorgfältig abgestimmt</span><h2 style={{ font: '700 clamp(32px,4vw,48px)/1.08 var(--font-display)', color: 'var(--navy)', letterSpacing: '-.05em' }}>Was diese Leistung ausmacht.</h2><p style={{ color: '#647078', lineHeight: 1.75 }}>{item.detail} Wir klären vorab, welche Bereiche und Besonderheiten für Ihren Standort wichtig sind.</p><div className="detail-bullets">{item.bullets.map(b => <span key={b}><Check size={17} />{b}</span>)}</div><a className="button" href="/#kontakt" data-testid="link-service-contact">Unverbindlich besprechen <ArrowUpRight size={15} /></a></div><img className="service-detail-image" src={item.image} alt={`Illustratives Bild für ${item.title}`} /></div></section><section className="section" style={{ background: '#eaf3ed' }}><div className="container"><div className="section-heading"><span className="eyebrow">Weitere Leistungen</span><h2>Auch dafür sind wir da.</h2></div><div className="service-grid">{SERVICE_LIST.filter(s => s.slug !== item.slug).slice(0, 4).map(s => { const SIcon = s.icon; return <Link className="service-card" href={`/leistungen/${s.slug}`} key={s.slug}><SIcon className="service-icon" /><h3>{s.title}</h3><p>{s.short}</p><ArrowUpRight className="service-arrow" /></Link>; })}</div></div></section></main><Footer /><CookieConsent /></div>;
}

function LegalPage({ type }: { type: 'impressum' | 'datenschutz' }) {
  const title = type === 'impressum' ? 'Impressum' : 'Datenschutz';
  return <div className="site-shell"><Meta title={`${title} | Klarraum Gebäudereinigung`} /><Header /><main className="legal-page container"><span className="eyebrow">Klarraum Gebäudereinigung</span><h1>{title}</h1><span className="disclaimer">Platzhalterseite – vor Veröffentlichung rechtlich vervollständigen lassen.</span>{type === 'impressum' ? <><p><strong>Angaben gemäß § 5 TMG</strong></p><p>{BUSINESS.company}<br />{BUSINESS.address}<br />Deutschland</p><p>Vertreten durch: Geschäftsführung – bitte ergänzen</p><p>Kontakt<br />Telefon: {BUSINESS.phoneDisplay}<br />E-Mail: {BUSINESS.email}</p><p>Registereintrag und Umsatzsteuer-ID: Angaben vor Veröffentlichung ergänzen.</p><p>Die Angaben auf dieser Seite sind Demo-Platzhalter und keine rechtsgültige Anbieterkennzeichnung.</p></> : <><p><strong>Verantwortliche Stelle</strong></p><p>{BUSINESS.company}, {BUSINESS.address}, {BUSINESS.email}</p><p>Diese Website verarbeitet Angaben, die Sie über das Kontaktformular senden, ausschließlich zur Bearbeitung Ihrer Anfrage. Die verbindliche Rechtsgrundlage, Speicherdauer, Betroffenenrechte, Hosting- und Auftragsverarbeitungsangaben müssen vor Veröffentlichung ergänzt und rechtlich geprüft werden.</p><p>Auf dieser Demo-Website werden keine optionalen Marketing- oder Analyse-Cookies eingesetzt. Notwendige lokale Speichereinträge dokumentieren lediglich Ihre Cookie-Auswahl.</p><p>Dies ist ein Platzhalter und ersetzt keine vollständige Datenschutzerklärung.</p></>}</main><Footer /><CookieConsent /></div>;
}

function AdminPage() {
  const [, setLocation] = useLocation();
  const { data, isLoading, isError, error, refetch } = useListInquiries({ query: { queryKey: getListInquiriesQueryKey(), retry: false } });
  const inquiries = data as Inquiry[] | undefined;
  const errorText = error instanceof Error ? error.message : 'Die Anfragen konnten nicht geladen werden.';
  const unauthorized = isError && /401|403|unauthor|forbidden/i.test(errorText);
  return <div className="admin-page"><div className="admin-top"><div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><Brand /><Link href="/" className="button button-outline" data-testid="link-admin-home"><ArrowLeft size={15} /> Zur Website</Link></div></div><main className="container admin-content"><span className="eyebrow">Interner Bereich</span><h1>Anfragen</h1><p style={{ color: '#68757b' }}>Eingehende Kontaktanfragen. Zugriff wird serverseitig autorisiert.</p>
    {isLoading && <div className="admin-state" aria-label="Anfragen werden geladen" data-testid="status-admin-loading"><div className="skeleton" /><div className="skeleton" style={{ marginTop: 14, width: '78%' }} /></div>}
    {isError && <div className="admin-state" role="alert" data-testid={unauthorized ? 'status-admin-unauthorized' : 'status-admin-error'}><strong>{unauthorized ? 'Zugriff nicht autorisiert' : 'Anfragen derzeit nicht verfügbar'}</strong><p>{unauthorized ? 'Bitte melden Sie sich mit einem berechtigten Administrationskonto an. Der Server schützt diese Übersicht.' : errorText}</p><div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}><button className="button" onClick={() => refetch()} data-testid="button-admin-retry">Erneut versuchen</button><button className="button button-outline" onClick={() => setLocation('/sign-in')} data-testid="button-admin-sign-in">Mit Clerk anmelden</button></div></div>}
    {!isLoading && !isError && inquiries?.length === 0 && <div className="admin-state" data-testid="status-admin-empty"><strong>Noch keine Anfragen</strong><p>Neue Formularanfragen erscheinen hier, sobald sie eingehen.</p></div>}
    {!isLoading && !isError && !!inquiries?.length && <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Kontakt</th><th>Unternehmen</th><th>Objekt & Standort</th><th>Fläche</th><th>Rhythmus</th><th>Eingegangen</th></tr></thead><tbody>{inquiries.map((item, i) => <tr key={item.id} data-testid={`row-inquiry-${item.id}`}><td><strong>{item.firstName} {item.lastName}</strong><br /><a href={`mailto:${item.email}`}>{item.email}</a>{item.phone && <><br /><a href={`tel:${item.phone}`}>{item.phone}</a></>}</td><td>{item.company || '—'}</td><td>{item.propertyType}<br />{item.location}</td><td>{item.areaSqm ? `${item.areaSqm} m²` : '—'}</td><td>{item.frequency}</td><td>{new Date(item.createdAt).toLocaleDateString('de-DE')}</td></tr>)}</tbody></table></div>}
  </main></div>;
}

function NotFound() {
  return <div className="site-shell"><Header /><main className="legal-page container"><span className="eyebrow">404 · Raum nicht gefunden</span><h1>Hier ist noch nichts eingerichtet.</h1><p>Die gesuchte Seite gibt es nicht oder sie wurde verschoben.</p><Link className="button" href="/" data-testid="link-not-found-home">Zur Startseite <ArrowRight size={15} /></Link></main><Footer /></div>;
}

function SignInPage() {
  return <div className="clerk-screen"><aside className="clerk-aside"><Brand light /><div><span className="eyebrow" style={{ color: '#a6d8bf' }}>Klarraum intern</span><h1>Schön, dass Sie da sind.</h1><p style={{ color: '#c4d2d1', lineHeight: 1.7 }}>Melden Sie sich an, um auf Ihren geschützten Bereich zuzugreifen.</p></div><span style={{ color: '#99b0b0', fontSize: 11 }}>Sicherer Zugang · Klarraum Gebäudereinigung</span></aside><div className="clerk-main">{clerkPubKey ? <SignIn routing="path" path={`${basePath}/sign-in`} signUpUrl={`${basePath}/sign-up`} /> : <div className="admin-state" data-testid="status-clerk-not-configured"><strong>Anmeldung noch nicht verfügbar</strong><p>Clerk-Zugangsdaten werden für diese Bereitstellung benötigt.</p></div>}</div></div>;
}
function SignUpPage() {
  return <div className="clerk-screen"><aside className="clerk-aside"><Brand light /><div><span className="eyebrow" style={{ color: '#a6d8bf' }}>Klarraum intern</span><h1>Ein Zugang für Ihr Team.</h1><p style={{ color: '#c4d2d1', lineHeight: 1.7 }}>Erstellen Sie ein Konto für den geschützten Bereich.</p></div><span style={{ color: '#99b0b0', fontSize: 11 }}>Sicherer Zugang · Klarraum Gebäudereinigung</span></aside><div className="clerk-main">{clerkPubKey ? <SignUp routing="path" path={`${basePath}/sign-up`} signInUrl={`${basePath}/sign-in`} /> : <div className="admin-state" data-testid="status-clerk-not-configured"><strong>Registrierung noch nicht verfügbar</strong><p>Clerk-Zugangsdaten werden für diese Bereitstellung benötigt.</p></div>}</div></div>;
}

function ClerkRoutes() {
  const [, setLocation] = useLocation();
  const routes = <Switch>
    <Route path="/" component={Home} />
    <Route path="/leistungen/:slug" component={ServiceDetail} />
    <Route path="/impressum"><LegalPage type="impressum" /></Route>
    <Route path="/datenschutz"><LegalPage type="datenschutz" /></Route>
    <Route path="/admin" component={AdminPage} />
    <Route path="/sign-in/*?" component={SignInPage} />
    <Route path="/sign-up/*?" component={SignUpPage} />
    <Route component={NotFound} />
  </Switch>;
  if (!clerkPubKey) return routes;
  return <ClerkProvider
    publishableKey={clerkPubKey}
    proxyUrl={clerkProxyUrl}
    appearance={{
      theme: shadcn,
      cssLayerName: 'clerk',
      options: { logoPlacement: 'inside', logoLinkUrl: basePath || '/', logoImageUrl: `${window.location.origin}${basePath}/logo.svg` },
      variables: { colorPrimary: '#24866A', colorForeground: '#202A30', colorMutedForeground: '#647078', colorDanger: '#a33a35', colorBackground: '#ffffff', colorInput: '#fcfdfc', colorInputForeground: '#202A30', colorNeutral: '#202A30', fontFamily: 'DM Sans, sans-serif', borderRadius: '4px' },
      elements: {
        rootBox: 'w-full flex justify-center', cardBox: 'bg-white rounded-lg w-[440px] max-w-full overflow-hidden', card: '!shadow-none !border-0 !bg-transparent !rounded-none', footer: '!shadow-none !border-0 !bg-transparent !rounded-none',
        headerTitle: 'text-[#142D3D] font-bold', headerSubtitle: 'text-[#647078]', socialButtonsBlockButtonText: 'text-[#202A30]', formFieldLabel: 'text-[#202A30]', footerActionLink: 'text-[#24866A]', footerActionText: 'text-[#647078]', dividerText: 'text-[#647078]', identityPreviewEditButton: 'text-[#24866A]', formFieldSuccessText: 'text-[#24866A]', alertText: 'text-[#202A30]', logoBox: 'rounded-md', logoImage: 'object-contain', socialButtonsBlockButton: 'border-[#d6e0da]', formButtonPrimary: 'bg-[#24866A] hover:bg-[#176d55]', formFieldInput: 'border-[#d6e0da] text-[#202A30]', footerAction: 'text-[#647078]', dividerLine: 'bg-[#d6e0da]', alert: 'border-[#d6e0da]', otpCodeFieldInput: 'border-[#d6e0da]', formFieldRow: 'gap-2', main: 'text-[#202A30]',
      },
    }}
    signInUrl={`${basePath}/sign-in`}
    signUpUrl={`${basePath}/sign-up`}
    localization={{ signIn: { start: { title: 'Willkommen zurück', subtitle: 'Melden Sie sich bei Klarraum an.' } }, signUp: { start: { title: 'Konto erstellen', subtitle: 'Richten Sie Ihren Zugang ein.' } } }}
    routerPush={to => setLocation(stripBase(to))}
    routerReplace={to => setLocation(stripBase(to), { replace: true })}
  >{routes}</ClerkProvider>;
}

function App() {
  return <QueryClientProvider client={queryClient}><WouterRouter base={basePath}><ClerkRoutes /></WouterRouter></QueryClientProvider>;
}

export default App;
