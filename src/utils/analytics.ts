import type { BioLinkKey } from '../config/doctorLinks';

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

let initialized = false;

/**
 * Inicializa Google Analytics 4 e Meta Pixel apenas quando IDs reais
 * são fornecidos via variáveis de ambiente, sem coletar dados sensíveis
 * de pacientes ou informações clínicas (conformidade LGPD e sigilo médico).
 */
export function initPrivacySafeAnalytics(): void {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;

  const gaId = (import.meta.env.VITE_GA_MEASUREMENT_ID || '').trim();
  const metaPixelId = (import.meta.env.VITE_META_PIXEL_ID || '').trim();

  if (gaId && /^[A-Z0-9-]+$/i.test(gaId)) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args as unknown as Record<string, unknown>);
    };
    window.gtag('js', new Date());
    window.gtag('config', gaId, {
      anonymize_ip: true,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });

    const gaScript = document.createElement('script');
    gaScript.async = true;
    gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
    document.head.appendChild(gaScript);
  }

  if (metaPixelId && /^\d+$/.test(metaPixelId)) {
    const fbqStub = function fbq(...args: unknown[]) {
      const queue = (fbqStub as unknown as { queue?: unknown[] }).queue || [];
      queue.push(args);
      (fbqStub as unknown as { queue?: unknown[] }).queue = queue;
    };
    window.fbq = window.fbq || fbqStub;
    window.fbq('init', metaPixelId);
    window.fbq('track', 'PageView');

    const fbScript = document.createElement('script');
    fbScript.async = true;
    fbScript.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(fbScript);
  }
}

/**
 * Registra apenas o evento anônimo de navegação nos botões da BIO,
 * sem transmitir dados pessoais, parâmetros de saúde ou mensagens do paciente.
 */
export function trackBioLinkClick(linkKey: BioLinkKey, destinationConfigured: boolean): void {
  if (typeof window === 'undefined') return;

  const payload = {
    event: 'bio_link_click',
    link_id: linkKey,
    destination_configured: destinationConfigured,
  };

  if (typeof window.gtag === 'function') {
    window.gtag('event', 'bio_link_click', {
      event_category: 'bio_navigation',
      event_label: linkKey,
      transport_type: 'beacon',
    });
  }

  if (typeof window.fbq === 'function') {
    window.fbq('trackCustom', 'BioLinkClick', {
      link_id: linkKey,
    });
  }

  window.dispatchEvent(new CustomEvent('bio:link_click', { detail: payload }));
}
