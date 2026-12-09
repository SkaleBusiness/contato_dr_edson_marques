export type BioLinkKey = 'whatsapp_schedule' | 'clinic_location' | 'google_reviews';

export interface DoctorChannelLink {
  key: BioLinkKey;
  title: string;
  subtitle: string;
  href: string;
}

export const WHATSAPP_NUMBER = '556496100019';

export const WHATSAPP_PREFILLED_MESSAGE =
  'Olá, vim pelo instagram e gostaria de falar com o atendimento do Dr. Edson Marques.';

function sanitizePhoneNumber(raw: string | undefined, fallback: string): string {
  if (!raw) return fallback;
  const digits = raw.replace(/\D/g, '');
  return digits.length >= 10 ? digits : fallback;
}

function sanitizeExternalUrl(raw: string | undefined, fallback: string): string {
  if (!raw) return fallback;
  const trimmed = raw.trim();
  if (!trimmed) return fallback;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return fallback;
  } catch {
    return fallback;
  }
}

const whatsappDigits = sanitizePhoneNumber(
  import.meta.env.VITE_WHATSAPP_NUMBER,
  WHATSAPP_NUMBER,
);
const mapsUrl = sanitizeExternalUrl(
  import.meta.env.VITE_GOOGLE_MAPS_URL,
  'https://share.google/lp4WlcmIl9jefmt66',
);
const reviewsUrl = sanitizeExternalUrl(
  import.meta.env.VITE_GOOGLE_REVIEWS_URL,
  'https://g.page/r/CRyC-iqxy_XvEAI/review',
);

export const DOCTOR_CHANNELS: Record<BioLinkKey, DoctorChannelLink> = {
  whatsapp_schedule: {
    key: 'whatsapp_schedule',
    title: 'Agende sua consulta',
    subtitle: 'Converse com nossa equipe pelo WhatsApp.',
    href: `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(WHATSAPP_PREFILLED_MESSAGE)}`,
  },
  clinic_location: {
    key: 'clinic_location',
    title: 'Localização da clínica',
    subtitle: 'Veja como chegar ao nosso consultório.',
    href: mapsUrl,
  },
  google_reviews: {
    key: 'google_reviews',
    title: 'Avalie meu atendimento',
    subtitle: 'Compartilhe sua experiência no Google.',
    href: reviewsUrl,
  },
};

export const DOCTOR_PROFILE = {
  name: 'Dr. Edson Marques',
  specialtiesLine: 'Reprodução Humana | Obstetrícia | FIV',
  credentialsLine: 'CRM-GO 20242 | RQE 20971',
  locationLine: 'Rio Verde – GO',
  tagline: 'Ciência, cuidado e tecnologia para cada etapa do sonho de construir uma família.',
  cfmNotice: 'Conteúdo informativo – Resolução CFM nº 2.336/2023.',
  agencyCreditText: 'Gestão de tráfego pago e marketing por Skale Marketing',
  agencyName: 'SKALE MARKETING',
  agencyInstagramHandle: '@skale.business',
  agencyInstagramUrl: 'https://www.instagram.com/skale.business/',
} as const;
