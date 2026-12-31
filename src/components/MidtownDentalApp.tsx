import React, { useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import NumberFlow from '@number-flow/react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  FlaskConical,
  Globe,
  Mail,
  MapPin,
  Menu,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  X,
} from 'lucide-react';

type Lang = 'en' | 'es';
type CategoryId = 'all' | 'preventive' | 'cosmetic' | 'restorative' | 'comfort';

interface ServiceItem {
  id: string;
  category: Exclude<CategoryId, 'all'>;
  en: { name: string; summary: string };
  es: { name: string; summary: string };
  labSupported?: boolean;
}

const SPRING = {
  type: 'spring' as const,
  stiffness: 320,
  damping: 28,
  mass: 0.9,
};

const EASE = [0.22, 1, 0.36, 1] as const;

const PHOTOS = {
  heroClinic:
    'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1400&q=82',
  clinicalCare:
    'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1400&q=82',
  labPrecision:
    'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1400&q=82',
  naturalSmile:
    'https://images.unsplash.com/photo-1675526607070-f5cbd71dde92?auto=format&fit=crop&w=1400&q=82',
};

const SERVICES: ServiceItem[] = [
  {
    id: 'initial-oral-exam',
    category: 'preventive',
    en: {
      name: 'Initial Oral Exam',
      summary: 'Comprehensive baseline evaluation of teeth, gums, and bite to plan your care.',
    },
    es: {
      name: 'Examen Oral Inicial',
      summary: 'Evaluación integral inicial de dientes, encías y mordida para planificar su cuidado.',
    },
  },
  {
    id: 'oral-cancer-screenings',
    category: 'preventive',
    en: {
      name: 'Oral Cancer Screenings',
      summary: 'Careful visual and tissue checks designed for early detection and peace of mind.',
    },
    es: {
      name: 'Exámenes de Cáncer Oral',
      summary: 'Revisiones cuidadosas de tejidos orales enfocadas en la detección temprana.',
    },
  },
  {
    id: 'pediatric-dentistry',
    category: 'preventive',
    en: {
      name: 'Pediatric Dentistry',
      summary: 'Gentle, age-appropriate dental visits supporting healthy smiles for children.',
    },
    es: {
      name: 'Odontología Pediátrica',
      summary: 'Visitas dentales suaves y adaptadas para cuidar la sonrisa de los niños.',
    },
  },
  {
    id: 'periodontal-care',
    category: 'preventive',
    en: {
      name: 'Periodontal Care',
      summary: 'Focused gum health treatments to protect the supporting foundation of your teeth.',
    },
    es: {
      name: 'Cuidado Periodontal',
      summary: 'Tratamientos enfocados en la salud de las encías para proteger el soporte dental.',
    },
  },
  {
    id: 'cosmetic-dentistry',
    category: 'cosmetic',
    en: {
      name: 'Cosmetic Dentistry',
      summary: 'Personalized aesthetic treatments tailored to natural tooth proportions and shade.',
    },
    es: {
      name: 'Odontología Cosmética',
      summary: 'Tratamientos estéticos personalizados respetando la forma y el tono natural.',
    },
  },
  {
    id: 'veneers',
    category: 'cosmetic',
    labSupported: true,
    en: {
      name: 'Veneers',
      summary: 'Custom ceramic shells designed to refine shape, spacing, and surface appearance.',
    },
    es: {
      name: 'Carillas Dentales',
      summary: 'Láminas de cerámica a medida para armonizar forma, espacios y apariencia dental.',
    },
  },
  {
    id: 'teeth-whitening',
    category: 'cosmetic',
    en: {
      name: 'Teeth Whitening',
      summary: 'Clinical brightening options supervised for enamel safety and balanced shade.',
    },
    es: {
      name: 'Blanqueamiento Dental',
      summary: 'Opciones clínicas de aclaramiento supervisadas para cuidar el esmalte.',
    },
  },
  {
    id: 'orthodontics',
    category: 'cosmetic',
    en: {
      name: 'Orthodontics',
      summary: 'Alignment solutions to improve bite function and tooth positioning.',
    },
    es: {
      name: 'Ortodoncia',
      summary: 'Soluciones de alineación para mejorar la función de la mordida y la posición dental.',
    },
  },
  {
    id: 'implant-dentistry',
    category: 'restorative',
    labSupported: true,
    en: {
      name: 'Implant Dentistry',
      summary: 'Long-term tooth replacement anchored for natural stability and chewing comfort.',
    },
    es: {
      name: 'Implantología Dental',
      summary: 'Reemplazo dental de largo plazo diseñado para brindar estabilidad y comodidad.',
    },
  },
  {
    id: 'crowns-caps',
    category: 'restorative',
    labSupported: true,
    en: {
      name: 'Crowns & Caps',
      summary: 'Protective full-coverage restorations crafted to restore strength and appearance.',
    },
    es: {
      name: 'Coronas y Fundas',
      summary: 'Restauraciones protectoras de cobertura completa para recuperar fuerza y estética.',
    },
  },
  {
    id: 'bridges',
    category: 'restorative',
    labSupported: true,
    en: {
      name: 'Bridges',
      summary: 'Fixed prosthetic restorations that span gaps left by one or more missing teeth.',
    },
    es: {
      name: 'Puentes Dentales',
      summary: 'Restauraciones protésicas fijas que cubren el espacio de uno o más dientes ausentes.',
    },
  },
  {
    id: 'dentures',
    category: 'restorative',
    labSupported: true,
    en: {
      name: 'Dentures',
      summary: 'Custom removable prosthetics fitted for comfortable function and natural aesthetics.',
    },
    es: {
      name: 'Prótesis Dentales',
      summary: 'Prótesis removibles a medida ajustadas para ofrecer comodidad y apariencia natural.',
    },
  },
  {
    id: 'dental-fillings',
    category: 'restorative',
    en: {
      name: 'Dental Fillings',
      summary: 'Conservative restorations to repair cavities and preserve healthy tooth structure.',
    },
    es: {
      name: 'Empastes Dentales',
      summary: 'Restauraciones conservadoras para tratar caries y preservar la estructura dental.',
    },
  },
  {
    id: 'onsite-dental-lab',
    category: 'restorative',
    labSupported: true,
    en: {
      name: 'Onsite Dental Lab',
      summary: 'In-house prosthetic craftsmanship allowing direct shade and fit coordination.',
    },
    es: {
      name: 'Laboratorio Dental en Sitio',
      summary: 'Elaboración protésica interna que facilita la coordinación directa de tono y ajuste.',
    },
  },
  {
    id: 'emergency-treatment',
    category: 'comfort',
    en: {
      name: 'Emergency Treatment',
      summary: 'Prompt clinical evaluation and relief for sudden tooth pain, trauma, or swelling.',
    },
    es: {
      name: 'Tratamiento de Emergencia',
      summary: 'Evaluación clínica oportuna y alivio ante dolor agudo, fracturas o inflamación.',
    },
  },
  {
    id: 'root-canals',
    category: 'comfort',
    en: {
      name: 'Root Canals',
      summary: 'Endodontic care aimed at relieving internal tooth infection and saving natural teeth.',
    },
    es: {
      name: 'Tratamientos de Conducto',
      summary: 'Atención endodóntica enfocada en aliviar infecciones internas y conservar el diente.',
    },
  },
  {
    id: 'extractions',
    category: 'comfort',
    en: {
      name: 'Extractions',
      summary: 'Careful tooth removal when a tooth cannot be restored, with clear aftercare guidance.',
    },
    es: {
      name: 'Extracciones Dentales',
      summary: 'Retiro cuidadoso de piezas no restaurables con indicaciones claras de recuperación.',
    },
  },
  {
    id: 'sedation-dentistry',
    category: 'comfort',
    en: {
      name: 'Sedation Dentistry',
      summary: 'Calming comfort options for patients who feel anxious during dental procedures.',
    },
    es: {
      name: 'Odontología con Sedación',
      summary: 'Opciones de sedación pensadas para pacientes que sienten ansiedad en sus citas.',
    },
  },
  {
    id: 'laser-dentistry',
    category: 'comfort',
    en: {
      name: 'Laser Dentistry',
      summary: 'Modern laser-assisted techniques supporting precise, gentle clinical treatments.',
    },
    es: {
      name: 'Odontología Láser',
      summary: 'Técnicas asistidas por láser para procedimientos clínicos precisos y suaves.',
    },
  },
  {
    id: 'tmj-treatment',
    category: 'comfort',
    en: {
      name: 'TMJ Treatment',
      summary: 'Evaluation and management for jaw joint tension, clicking, and bite discomfort.',
    },
    es: {
      name: 'Tratamiento de ATM',
      summary: 'Evaluación y manejo de tensión mandibular, chasquidos y molestias en la mordida.',
    },
  },
];

const COPY = {
  en: {
    nav: {
      treatments: 'Treatments',
      lab: 'Onsite Lab',
      visit: 'Location',
      book: 'Request Appointment',
      bilingualBadge: 'Hablamos Español',
    },
    hero: {
      eyebrow: 'Doral, Florida · 7885 NW 107th Ave, Suite 5',
      titleStart: 'Thoughtful dentistry &',
      titleItalic: 'in-house lab',
      titleEnd: 'precision in Midtown Doral.',
      subtitle:
        'From initial oral exams and pediatric care to implants, orthodontics, laser dentistry, and emergency treatment—comprehensive care under one roof in English and Spanish.',
      ctaPrimary: 'Request an Appointment',
      ctaSecondary: 'Explore All Treatments',
      callLabel: 'Direct Line',
      labTag: 'Onsite Dental Lab',
      labSub: 'Direct clinical & prosthetic coordination',
      bilingualTag: 'Bilingual Practice',
      bilingualSub: 'English & Español',
    },
    finder: {
      eyebrow: 'Interactive Treatment Finder',
      title: 'Comprehensive care, organized clearly.',
      subtitle:
        'Filter by care area or search any treatment. Select a service to pre-fill your appointment request.',
      searchPlaceholder: 'Search veneers, implants, emergency, pediatric...',
      showingLabel: 'Showing',
      ofLabel: 'of',
      treatmentsUnit: 'treatments',
      selectAction: 'Inquire about this',
      labBadge: 'Onsite Lab',
      emptyState: 'No matching treatments found. Try clearing your search or selecting All Services.',
      resetBtn: 'Reset filter',
      tabs: [
        { id: 'all' as CategoryId, label: 'All Services' },
        { id: 'preventive' as CategoryId, label: 'Preventive & Family' },
        { id: 'cosmetic' as CategoryId, label: 'Cosmetic & Ortho' },
        { id: 'restorative' as CategoryId, label: 'Restorative & Lab' },
        { id: 'comfort' as CategoryId, label: 'Comfort & Urgent' },
      ],
    },
    lab: {
      eyebrow: 'Onsite Dental Laboratory',
      title: 'Craftsmanship right where you are treated.',
      subtitle:
        'Having an onsite dental lab at Midtown Doral Dental connects clinical treatment directly with prosthetic fabrication—supporting natural shade matching and precise fit across restorative and cosmetic cases.',
      points: [
        {
          title: 'Direct Shade & Fit Collaboration',
          desc: 'Restorations such as crowns & caps, veneers, bridges, and dentures are coordinated right on site.',
        },
        {
          title: 'Implant & Restorative Continuity',
          desc: 'Seamless communication between your dental visit and the lab crafting your final restoration.',
        },
        {
          title: 'Laser & Sedation Options Available',
          desc: 'Modern clinical options including laser dentistry and sedation dentistry for patient comfort.',
        },
      ],
      cta: 'Discuss a Restorative Plan',
    },
    approach: {
      eyebrow: 'Patient Experience',
      title: 'Calm, bilingual care for every stage of life.',
      cards: [
        {
          title: 'Family & Preventive Foundation',
          desc: 'Initial oral exams, oral cancer screenings, periodontal care, and pediatric dentistry in a welcoming Doral suite.',
        },
        {
          title: 'Urgent & Comfort-Focused Care',
          desc: 'Emergency treatment, root canals, extractions, TMJ treatment, laser dentistry, and sedation dentistry when you need relief.',
        },
        {
          title: 'English & Spanish Communication',
          desc: 'Clear explanations of treatment options and aftercare in the language you feel most comfortable speaking.',
        },
      ],
    },
    contact: {
      eyebrow: 'Visit & Contact',
      title: 'Schedule your visit in Midtown Doral.',
      subtitle:
        'Call our office directly, email us, or send a quick request below and our bilingual team will follow up to confirm your appointment.',
      addressLabel: 'Office Address',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      languageLabel: 'Languages',
      languageValue: 'English & Español (Hablamos Español)',
      form: {
        name: 'Full Name',
        namePlaceholder: 'Your name',
        phone: 'Phone Number',
        phonePlaceholder: '(305) 000-0000',
        email: 'Email Address',
        emailPlaceholder: 'you@example.com',
        service: 'Treatment of Interest',
        serviceDefault: 'General Consultation / Initial Oral Exam',
        prefLang: 'Preferred Language',
        notes: 'Notes or Questions (Optional)',
        notesPlaceholder: 'Let us know if you have a specific concern or urgent dental need...',
        submit: 'Send Appointment Request',
        submittedTitle: 'Request Ready for Follow-Up',
        submittedBody:
          'Thank you. Our team at Midtown Doral Dental has recorded your request details below. For immediate assistance or urgent dental care, please call us directly.',
        newRequest: 'Send Another Request',
      },
    },
    footer: {
      tagline: 'Comprehensive dental care & onsite dental lab in Doral, Florida.',
      rights: 'Midtown Doral Dental. All rights reserved.',
    },
  },
  es: {
    nav: {
      treatments: 'Tratamientos',
      lab: 'Laboratorio',
      visit: 'Ubicación',
      book: 'Solicitar Cita',
      bilingualBadge: 'English Spoken',
    },
    hero: {
      eyebrow: 'Doral, Florida · 7885 NW 107th Ave, Suite 5',
      titleStart: 'Odontología cuidada y',
      titleItalic: 'laboratorio en sitio',
      titleEnd: 'en Midtown Doral.',
      subtitle:
        'Desde exámenes orales iniciales y odontología pediátrica hasta implantes, ortodoncia, odontología láser y emergencias: atención integral en un solo lugar, en inglés y español.',
      ctaPrimary: 'Solicitar una Cita',
      ctaSecondary: 'Explorar Tratamientos',
      callLabel: 'Línea Directa',
      labTag: 'Laboratorio en Sitio',
      labSub: 'Coordinación clínica y protésica directa',
      bilingualTag: 'Clínica Bilingüe',
      bilingualSub: 'Español e Inglés',
    },
    finder: {
      eyebrow: 'Buscador Interactivo de Tratamientos',
      title: 'Cuidado integral, organizado con claridad.',
      subtitle:
        'Filtre por área de atención o busque un tratamiento específico. Seleccione un servicio para incluirlo en su solicitud de cita.',
      searchPlaceholder: 'Buscar carillas, implantes, emergencia, pediatría...',
      showingLabel: 'Mostrando',
      ofLabel: 'de',
      treatmentsUnit: 'tratamientos',
      selectAction: 'Consultar sobre esto',
      labBadge: 'Lab en Sitio',
      emptyState: 'No se encontraron tratamientos. Pruebe borrando la búsqueda o eligiendo Todos.',
      resetBtn: 'Restablecer filtro',
      tabs: [
        { id: 'all' as CategoryId, label: 'Todos' },
        { id: 'preventive' as CategoryId, label: 'Preventiva y Familia' },
        { id: 'cosmetic' as CategoryId, label: 'Cosmética y Ortodoncia' },
        { id: 'restorative' as CategoryId, label: 'Restaurativa y Lab' },
        { id: 'comfort' as CategoryId, label: 'Confort y Urgencias' },
      ],
    },
    lab: {
      eyebrow: 'Laboratorio Dental en Sitio',
      title: 'Precisión protésica en el mismo lugar de su atención.',
      subtitle:
        'Contar con un laboratorio dental en sitio en Midtown Doral Dental conecta directamente el cuidado clínico con la elaboración protésica, favoreciendo la armonía de color y el ajuste preciso.',
      points: [
        {
          title: 'Coordinación Directa de Tono y Ajuste',
          desc: 'Restauraciones como coronas y fundas, carillas, puentes y prótesis se coordinan directamente en nuestra clínica.',
        },
        {
          title: 'Continuidad en Implantes y Restauraciones',
          desc: 'Comunicación fluida entre su consulta clínica y el laboratorio encargado de su restauración.',
        },
        {
          title: 'Opciones de Láser y Sedación',
          desc: 'Alternativas clínicas modernas que incluyen odontología láser y sedación para mayor tranquilidad.',
        },
      ],
      cta: 'Consultar Plan Restaurativo',
    },
    approach: {
      eyebrow: 'Experiencia del Paciente',
      title: 'Atención serena y bilingüe para cada etapa.',
      cards: [
        {
          title: 'Base Preventiva y Familiar',
          desc: 'Exámenes orales iniciales, exámenes de cáncer oral, cuidado periodontal y odontología pediátrica en Doral.',
        },
        {
          title: 'Alivio Oportuno y Confort',
          desc: 'Tratamiento de emergencia, conductos, extracciones, tratamiento de ATM, odontología láser y sedación.',
        },
        {
          title: 'Comunicación en Español e Inglés',
          desc: 'Explicaciones claras sobre sus opciones y cuidados posteriores en el idioma de su preferencia.',
        },
      ],
    },
    contact: {
      eyebrow: 'Visítenos y Contacto',
      title: 'Programe su visita en Midtown Doral.',
      subtitle:
        'Llámenos directamente, escríbanos por correo o envíe su solicitud a continuación para que nuestro equipo bilingüe se comunique con usted.',
      addressLabel: 'Dirección',
      phoneLabel: 'Teléfono',
      emailLabel: 'Correo Electrónico',
      languageLabel: 'Idiomas',
      languageValue: 'Español e Inglés (Hablamos Español)',
      form: {
        name: 'Nombre Completo',
        namePlaceholder: 'Su nombre',
        phone: 'Teléfono',
        phonePlaceholder: '(305) 000-0000',
        email: 'Correo Electrónico',
        emailPlaceholder: 'usted@ejemplo.com',
        service: 'Tratamiento de Interés',
        serviceDefault: 'Consulta General / Examen Oral Inicial',
        prefLang: 'Idioma Preferido',
        notes: 'Notas o Preguntas (Opcional)',
        notesPlaceholder: 'Cuéntenos si tiene alguna consulta específica o urgencia dental...',
        submit: 'Enviar Solicitud de Cita',
        submittedTitle: 'Solicitud Lista para Seguimiento',
        submittedBody:
          'Gracias. Hemos registrado los detalles de su solicitud para Midtown Doral Dental. Para atención inmediata o emergencias dentales, llámenos directamente.',
        newRequest: 'Enviar Otra Solicitud',
      },
    },
    footer: {
      tagline: 'Odontología integral y laboratorio dental en sitio en Doral, Florida.',
      rights: 'Midtown Doral Dental. Todos los derechos reservados.',
    },
  },
};

export default function MidtownDentalApp() {
  const [lang, setLang] = useState<Lang>('en');
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [selectedService, setSelectedService] = useState<string>('');
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    email: '',
    preferredLang: 'en' as Lang,
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const t = COPY[lang];

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SERVICES.filter((svc) => {
      const matchesCategory = activeCategory === 'all' || svc.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        svc.en.name.toLowerCase().includes(q) ||
        svc.en.summary.toLowerCase().includes(q) ||
        svc.es.name.toLowerCase().includes(q) ||
        svc.es.summary.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, searchQuery]);

  const handleSelectService = (serviceName: string) => {
    setSelectedService(serviceName);
    setSubmitted(false);
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-canvas text-ink">
        {/* Top utility bar */}
        <div className="border-b border-line bg-surface/90 text-xs text-ink-muted">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>7885 NW 107th Ave, Suite 5, Doral, FL 33178</span>
              </span>
              <a
                href="tel:+13053077017"
                className="inline-flex items-center gap-1.5 font-medium text-ink hover:text-accent transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>(305) 307-7017</span>
              </a>
            </div>
            <span className="hidden items-center gap-1.5 font-medium text-accent sm:inline-flex">
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Hablamos Español</span>
            </span>
          </div>
        </div>

        {/* Sticky Navigation */}
        <header className="sticky top-0 z-40 border-b border-line/80 bg-canvas/92 md:backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
            <a href="#" className="group flex items-center gap-3 focus:outline-none">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink text-canvas font-display text-xl tracking-tight">
                M
              </div>
              <div className="leading-tight">
                <span className="block text-sm font-semibold tracking-tight text-ink sm:text-base">
                  Midtown Doral Dental
                </span>
                <span className="block text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  Doral, FL
                </span>
              </div>
            </a>

            <nav className="hidden items-center gap-7 text-sm font-medium text-ink-muted md:flex">
              <a href="#treatments" className="hover:text-ink transition-colors">
                {t.nav.treatments}
              </a>
              <a href="#onsite-lab" className="hover:text-ink transition-colors">
                {t.nav.lab}
              </a>
              <a href="#contact" className="hover:text-ink transition-colors">
                {t.nav.visit}
              </a>
            </nav>

            <div className="flex items-center gap-2.5">
              {/* Bilingual EN/ES spring toggle */}
              <div
                role="group"
                aria-label="Language switcher"
                className="relative inline-flex items-center rounded-full border border-line bg-surface p-0.5 text-xs font-semibold"
              >
                {(['en', 'es'] as const).map((code) => {
                  const active = lang === code;
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => {
                        setLang(code);
                        setFormState((prev) => ({ ...prev, preferredLang: code }));
                      }}
                      className={`relative z-10 rounded-full px-3 py-1 transition-colors ${
                        active ? 'text-surface' : 'text-ink-muted hover:text-ink'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="lang-pill"
                          transition={SPRING}
                          className="absolute inset-0 -z-10 rounded-full bg-accent"
                        />
                      )}
                      {code.toUpperCase()}
                    </button>
                  );
                })}
              </div>

              <a
                href="#contact"
                className="tap-press hidden items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-canvas hover:bg-accent-dark sm:inline-flex"
              >
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.nav.book}</span>
              </a>

              <button
                type="button"
                aria-label="Toggle menu"
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="tap-press inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-ink md:hidden"
              >
                {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: EASE }}
                className="border-t border-line bg-surface px-4 py-4 md:hidden"
              >
                <div className="flex flex-col gap-3 text-sm font-medium">
                  <a
                    href="#treatments"
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-lg px-2 py-1.5 text-ink hover:bg-surface-tint"
                  >
                    {t.nav.treatments}
                  </a>
                  <a
                    href="#onsite-lab"
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-lg px-2 py-1.5 text-ink hover:bg-surface-tint"
                  >
                    {t.nav.lab}
                  </a>
                  <a
                    href="#contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-lg px-2 py-1.5 text-ink hover:bg-surface-tint"
                  >
                    {t.nav.visit}
                  </a>
                  <a
                    href="tel:+13053077017"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-4 py-2.5 text-xs font-semibold text-surface"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>(305) 307-7017</span>
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        <main>
          {/* Hero Section */}
          <section className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24">
            <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="lg:col-span-6"
              >
                <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-ink-muted">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  <span>{t.hero.eyebrow}</span>
                </p>

                <h1 className="mt-5 font-display text-5xl leading-[1.03] tracking-tight text-ink sm:text-6xl lg:text-[4.15rem]">
                  {t.hero.titleStart}{' '}
                  <em className="font-display italic text-accent">{t.hero.titleItalic}</em>{' '}
                  {t.hero.titleEnd}
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
                  {t.hero.subtitle}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="#contact"
                    className="tap-press inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-surface hover:bg-accent-dark"
                  >
                    <span>{t.hero.ctaPrimary}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#treatments"
                    className="tap-press inline-flex items-center gap-2 rounded-full border border-line bg-surface px-6 py-3.5 text-sm font-semibold text-ink hover:border-ink/30 hover:bg-surface-tint"
                  >
                    <span>{t.hero.ctaSecondary}</span>
                  </a>
                </div>

                {/* Fact-grounded clinical highlights */}
                <div className="mt-10 grid grid-cols-1 gap-4 border-t border-line pt-6 sm:grid-cols-2">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                      <FlaskConical className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-ink">{t.hero.labTag}</p>
                      <p className="text-xs leading-relaxed text-ink-muted">{t.hero.labSub}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                      <Globe className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-ink">{t.hero.bilingualTag}</p>
                      <p className="text-xs leading-relaxed text-ink-muted">
                        {t.hero.bilingualSub}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
                className="lg:col-span-6"
              >
                <div className="relative">
                  <div className="overflow-hidden rounded-[2rem] border border-line bg-surface p-2 shadow-[0_24px_60px_-30px_rgba(17,35,40,0.22)]">
                    <img
                      src={PHOTOS.heroClinic}
                      alt="Modern treatment suite at Midtown Doral Dental"
                      className="aspect-[4/3] w-full rounded-[1.5rem] object-cover"
                      loading="eager"
                    />
                  </div>

                  {/* Direct contact floating card */}
                  <div className="mt-4 flex items-center justify-between gap-4 rounded-2xl border border-line bg-surface px-5 py-4 sm:absolute sm:-bottom-6 sm:left-6 sm:right-6 sm:mt-0 sm:shadow-[0_18px_40px_-22px_rgba(17,35,40,0.28)]">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                        {t.hero.callLabel}
                      </p>
                      <a
                        href="tel:+13053077017"
                        className="mt-0.5 block text-base font-semibold text-ink hover:text-accent transition-colors"
                      >
                        (305) 307-7017
                      </a>
                    </div>
                    <a
                      href="mailto:info@midtowndoraldental.com"
                      className="tap-press inline-flex items-center gap-1.5 rounded-full bg-surface-tint px-3.5 py-2 text-xs font-semibold text-ink hover:bg-accent-soft hover:text-accent-dark"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="hidden sm:inline">info@midtowndoraldental.com</span>
                      <span className="sm:hidden">Email</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* Interactive Treatment Finder */}
          <section id="treatments" className="border-y border-line bg-surface py-16 sm:py-24">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.58, ease: EASE }}
                className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
              >
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                    {t.finder.eyebrow}
                  </p>
                  <h2 className="mt-2 font-display text-4xl leading-tight text-ink sm:text-5xl">
                    {t.finder.title}
                  </h2>
                  <p className="mt-3 text-base text-ink-muted">{t.finder.subtitle}</p>
                </div>

                {/* Live rolling count powered by NumberFlow */}
                <div className="inline-flex items-baseline gap-2 self-start rounded-2xl border border-line bg-canvas px-4 py-3 text-sm text-ink-muted lg:self-auto">
                  <span>{t.finder.showingLabel}</span>
                  <NumberFlow
                    value={filteredServices.length}
                    className="font-display text-2xl font-normal text-ink"
                  />
                  <span>{t.finder.ofLabel}</span>
                  <NumberFlow
                    value={SERVICES.length}
                    className="font-display text-2xl font-normal text-accent"
                  />
                  <span>{t.finder.treatmentsUnit}</span>
                </div>
              </motion.div>

              {/* Category spring tabs + Search input */}
              <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div
                  role="tablist"
                  aria-label="Treatment categories"
                  className="flex flex-wrap gap-1.5 rounded-2xl border border-line bg-canvas p-1.5"
                >
                  {t.finder.tabs.map((tab) => {
                    const isActive = activeCategory === tab.id;
                    return (
                      <button
                        key={tab.id}
                        role="tab"
                        aria-selected={isActive}
                        type="button"
                        onClick={() => setActiveCategory(tab.id)}
                        className={`relative z-10 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                          isActive ? 'text-surface' : 'text-ink-muted hover:text-ink'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="treatment-tab-pill"
                            transition={SPRING}
                            className="absolute inset-0 -z-10 rounded-xl bg-ink"
                          />
                        )}
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <div className="relative w-full lg:w-72">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.finder.searchPlaceholder}
                    className="w-full rounded-xl border border-line bg-canvas py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-ink-muted/70 focus:border-accent focus:outline-none"
                  />
                </div>
              </div>

              {/* Animated Service Grid */}
              <motion.div layout className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <AnimatePresence mode="popLayout">
                  {filteredServices.map((service) => {
                    const item = service[lang];
                    const isChosen = selectedService === item.name;
                    return (
                      <motion.article
                        layout
                        key={service.id}
                        initial={{ opacity: 0, y: 12, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.97 }}
                        transition={{ duration: 0.28, ease: EASE }}
                        className={`group flex flex-col justify-between rounded-2xl border p-5 transition-colors ${
                          isChosen
                            ? 'border-accent bg-accent-soft/45'
                            : 'border-line bg-canvas/60 hover:border-accent/45 hover:bg-surface'
                        }`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-base font-semibold text-ink">{item.name}</h3>
                            {service.labSupported && (
                              <span className="shrink-0 rounded-full bg-accent-soft px-2.5 py-0.5 text-[11px] font-semibold text-accent-dark">
                                {t.finder.labBadge}
                              </span>
                            )}
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                            {item.summary}
                          </p>
                        </div>

                        <div className="mt-5 pt-3 border-t border-line/70">
                          <button
                            type="button"
                            onClick={() => handleSelectService(item.name)}
                            className="tap-press inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:text-accent-dark"
                          >
                            <span>{t.finder.selectAction}</span>
                            <ArrowRight
                              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      </motion.article>
                    );
                  })}
                </AnimatePresence>
              </motion.div>

              {filteredServices.length === 0 && (
                <div className="mt-8 rounded-2xl border border-line bg-canvas p-8 text-center">
                  <p className="text-sm text-ink-muted">{t.finder.emptyState}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategory('all');
                      setSearchQuery('');
                    }}
                    className="tap-press mt-4 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-canvas"
                  >
                    {t.finder.resetBtn}
                  </button>
                </div>
              )}
            </div>
          </section>

          {/* Onsite Dental Lab Highlight */}
          <section id="onsite-lab" className="py-16 sm:py-24">
            <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.58, ease: EASE }}
                className="lg:col-span-6"
              >
                <div className="grid grid-cols-12 gap-4">
                  <div className="col-span-7 overflow-hidden rounded-3xl border border-line bg-surface p-1.5">
                    <img
                      src={PHOTOS.labPrecision}
                      alt="Dental prosthetics and orthodontic precision"
                      className="aspect-[4/5] w-full rounded-[1.25rem] object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="col-span-5 flex flex-col gap-4">
                    <div className="overflow-hidden rounded-3xl border border-line bg-surface p-1.5">
                      <img
                        src={PHOTOS.clinicalCare}
                        alt="Clinical dental examination and care"
                        className="aspect-square w-full rounded-[1.25rem] object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="overflow-hidden rounded-3xl border border-line bg-surface p-1.5">
                      <img
                        src={PHOTOS.naturalSmile}
                        alt="Natural healthy dental smile"
                        className="aspect-[4/5] w-full rounded-[1.25rem] object-cover"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.58, delay: 0.06, ease: EASE }}
                className="lg:col-span-6"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  {t.lab.eyebrow}
                </p>
                <h2 className="mt-2 font-display text-4xl leading-tight text-ink sm:text-5xl">
                  {t.lab.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink-muted">{t.lab.subtitle}</p>

                <div className="mt-7 space-y-4">
                  {t.lab.points.map((point, idx) => (
                    <div
                      key={point.title}
                      className="flex items-start gap-3.5 rounded-2xl border border-line bg-surface p-4"
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                        {idx === 0 ? (
                          <Sparkles className="h-4 w-4" aria-hidden="true" />
                        ) : idx === 1 ? (
                          <FlaskConical className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                        )}
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-ink">{point.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-ink-muted">{point.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() =>
                      handleSelectService(
                        lang === 'en' ? 'Onsite Dental Lab' : 'Laboratorio Dental en Sitio'
                      )
                    }
                    className="tap-press inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-canvas hover:bg-accent-dark"
                  >
                    <span>{t.lab.cta}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            </div>
          </section>

          {/* Patient Experience Pillars */}
          <section className="border-y border-line bg-surface py-16 sm:py-20">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  {t.approach.eyebrow}
                </p>
                <h2 className="mt-2 font-display text-4xl leading-tight text-ink sm:text-5xl">
                  {t.approach.title}
                </h2>
              </div>

              <div className="mt-10 grid gap-5 md:grid-cols-3">
                {t.approach.cards.map((card, i) => (
                  <motion.div
                    key={card.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.55, delay: i * 0.06, ease: EASE }}
                    className="rounded-2xl border border-line bg-canvas p-6"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
                      {i === 0 ? (
                        <Stethoscope className="h-5 w-5" aria-hidden="true" />
                      ) : i === 1 ? (
                        <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <Globe className="h-5 w-5" aria-hidden="true" />
                      )}
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-ink">{card.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">{card.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Contact & Appointment Request */}
          <section id="contact" className="py-16 sm:py-24">
            <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  {t.contact.eyebrow}
                </p>
                <h2 className="mt-2 font-display text-4xl leading-tight text-ink sm:text-5xl">
                  {t.contact.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink-muted">
                  {t.contact.subtitle}
                </p>

                <div className="mt-8 space-y-4">
                  <div className="flex items-start gap-3.5 rounded-2xl border border-line bg-surface p-4">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                        {t.contact.addressLabel}
                      </p>
                      <p className="mt-1 text-sm font-medium text-ink">
                        7885 NW 107th Ave, Suite 5
                        <br />
                        Doral, FL 33178
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 rounded-2xl border border-line bg-surface p-4">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                        {t.contact.phoneLabel}
                      </p>
                      <a
                        href="tel:+13053077017"
                        className="mt-1 block text-sm font-semibold text-ink hover:text-accent transition-colors"
                      >
                        (305) 307-7017
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 rounded-2xl border border-line bg-surface p-4">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                        {t.contact.emailLabel}
                      </p>
                      <a
                        href="mailto:info@midtowndoraldental.com"
                        className="mt-1 block text-sm font-semibold text-ink hover:text-accent transition-colors"
                      >
                        info@midtowndoraldental.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 rounded-2xl border border-line bg-surface p-4">
                    <Globe className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                        {t.contact.languageLabel}
                      </p>
                      <p className="mt-1 text-sm font-medium text-ink">{t.contact.languageValue}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-3xl border border-line bg-surface p-6 sm:p-8 shadow-[0_20px_50px_-32px_rgba(17,35,40,0.2)]">
                  <AnimatePresence mode="wait">
                    {submitted ? (
                      <motion.div
                        key="submitted"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.28, ease: EASE }}
                        className="py-6 text-center"
                      >
                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft text-accent">
                          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                        </div>
                        <h3 className="mt-4 font-display text-3xl text-ink">
                          {t.contact.form.submittedTitle}
                        </h3>
                        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
                          {t.contact.form.submittedBody}
                        </p>

                        <div className="mx-auto mt-6 max-w-md rounded-2xl border border-line bg-canvas p-4 text-left text-xs text-ink-muted space-y-1.5">
                          <p>
                            <strong className="text-ink">{t.contact.form.name}:</strong>{' '}
                            {formState.name}
                          </p>
                          <p>
                            <strong className="text-ink">{t.contact.form.service}:</strong>{' '}
                            {selectedService || t.contact.form.serviceDefault}
                          </p>
                          <p>
                            <strong className="text-ink">{t.contact.form.phone}:</strong>{' '}
                            {formState.phone}
                          </p>
                        </div>

                        <div className="mt-6 flex flex-wrap justify-center gap-3">
                          <a
                            href="tel:+13053077017"
                            className="tap-press inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-semibold text-surface hover:bg-accent-dark"
                          >
                            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>(305) 307-7017</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => setSubmitted(false)}
                            className="tap-press rounded-full border border-line bg-canvas px-5 py-2.5 text-xs font-semibold text-ink hover:bg-surface-tint"
                          >
                            {t.contact.form.newRequest}
                          </button>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.form
                        key="form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.24, ease: EASE }}
                        onSubmit={handleSubmit}
                        className="space-y-5"
                      >
                        <div className="grid gap-5 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="patient-name"
                              className="block text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted"
                            >
                              {t.contact.form.name}
                            </label>
                            <input
                              id="patient-name"
                              type="text"
                              required
                              value={formState.name}
                              onChange={(e) =>
                                setFormState((s) => ({ ...s, name: e.target.value }))
                              }
                              placeholder={t.contact.form.namePlaceholder}
                              className="mt-2 w-full rounded-xl border border-line bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-muted/65 focus:border-accent focus:outline-none"
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="patient-phone"
                              className="block text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted"
                            >
                              {t.contact.form.phone}
                            </label>
                            <input
                              id="patient-phone"
                              type="tel"
                              required
                              value={formState.phone}
                              onChange={(e) =>
                                setFormState((s) => ({ ...s, phone: e.target.value }))
                              }
                              placeholder={t.contact.form.phonePlaceholder}
                              className="mt-2 w-full rounded-xl border border-line bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-muted/65 focus:border-accent focus:outline-none"
                            />
                          </div>
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="patient-email"
                              className="block text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted"
                            >
                              {t.contact.form.email}
                            </label>
                            <input
                              id="patient-email"
                              type="email"
                              required
                              value={formState.email}
                              onChange={(e) =>
                                setFormState((s) => ({ ...s, email: e.target.value }))
                              }
                              placeholder={t.contact.form.emailPlaceholder}
                              className="mt-2 w-full rounded-xl border border-line bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-muted/65 focus:border-accent focus:outline-none"
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="patient-service"
                              className="block text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted"
                            >
                              {t.contact.form.service}
                            </label>
                            <select
                              id="patient-service"
                              value={selectedService}
                              onChange={(e) => setSelectedService(e.target.value)}
                              className="mt-2 w-full rounded-xl border border-line bg-canvas px-4 py-3 text-sm text-ink focus:border-accent focus:outline-none"
                            >
                              <option value="">{t.contact.form.serviceDefault}</option>
                              {SERVICES.map((svc) => (
                                <option key={svc.id} value={svc[lang].name}>
                                  {svc[lang].name}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div>
                          <span className="block text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted">
                            {t.contact.form.prefLang}
                          </span>
                          <div className="mt-2 flex gap-2.5">
                            {(['en', 'es'] as const).map((code) => {
                              const active = formState.preferredLang === code;
                              return (
                                <button
                                  key={code}
                                  type="button"
                                  onClick={() =>
                                    setFormState((s) => ({ ...s, preferredLang: code }))
                                  }
                                  className={`tap-press rounded-xl border px-4 py-2 text-xs font-semibold ${
                                    active
                                      ? 'border-accent bg-accent-soft text-accent-dark'
                                      : 'border-line bg-canvas text-ink-muted hover:text-ink'
                                  }`}
                                >
                                  {code === 'en' ? 'English' : 'Español'}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="patient-notes"
                            className="block text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted"
                          >
                            {t.contact.form.notes}
                          </label>
                          <textarea
                            id="patient-notes"
                            rows={3}
                            value={formState.notes}
                            onChange={(e) =>
                              setFormState((s) => ({ ...s, notes: e.target.value }))
                            }
                            placeholder={t.contact.form.notesPlaceholder}
                            className="mt-2 w-full rounded-xl border border-line bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-muted/65 focus:border-accent focus:outline-none"
                          />
                        </div>

                        <button
                          type="submit"
                          className="tap-press inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-surface hover:bg-accent-dark"
                        >
                          <span>{t.contact.form.submit}</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="border-t border-line bg-surface py-10">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
            <div>
              <p className="font-semibold text-ink">Midtown Doral Dental</p>
              <p className="mt-1 text-xs text-ink-muted">{t.footer.tagline}</p>
              <p className="mt-1 text-xs text-ink-muted">
                7885 NW 107th Ave, Suite 5, Doral, FL 33178 · (305) 307-7017 ·
                info@midtowndoraldental.com
              </p>
            </div>
            <p className="text-xs text-ink-muted">© {new Date().getFullYear()} {t.footer.rights}</p>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
