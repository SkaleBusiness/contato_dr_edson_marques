import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  DOCTOR_CHANNELS,
  type BioLinkKey,
  type DoctorChannelLink,
} from '../config/doctorLinks';
import { trackBioLinkClick } from '../utils/analytics';
import {
  ArrowRightSleekIcon,
  LocationPinIcon,
  ReviewStarIcon,
  WhatsAppIcon,
} from './Icons';

interface ButtonVisualConfig {
  channel: DoctorChannelLink;
  surfaceClass: string;
  titleColorClass: string;
  subtitleColorClass: string;
  iconWrapperClass: string;
  arrowColorClass: string;
  icon: ReactNode;
  delay: number;
}

export function GlassActionButtons() {
  const shouldReduceMotion = useReducedMotion();

  const buttons: ButtonVisualConfig[] = [
    {
      channel: DOCTOR_CHANNELS.whatsapp_schedule,
      surfaceClass: 'glass-chroma-primary',
      titleColorClass: 'text-[#FAF8F5]',
      subtitleColorClass: 'text-[#D4E5EE]/92',
      iconWrapperClass:
        'bg-[#FAF8F5]/12 text-[#FAF8F5] ring-1 ring-inset ring-[#EDF4F7]/28',
      arrowColorClass: 'text-[#EDF4F7]/85',
      icon: <WhatsAppIcon className="w-[21px] h-[21px]" />,
      delay: 0.24,
    },
    {
      channel: DOCTOR_CHANNELS.clinic_location,
      surfaceClass: 'glass-chroma-blue-beige',
      titleColorClass: 'text-[#18354A]',
      subtitleColorClass: 'text-[#365C75]',
      iconWrapperClass:
        'bg-white/60 text-[#18354A] ring-1 ring-inset ring-white/85',
      arrowColorClass: 'text-[#365C75]',
      icon: <LocationPinIcon className="w-[20px] h-[20px]" />,
      delay: 0.32,
    },
    {
      channel: DOCTOR_CHANNELS.google_reviews,
      surfaceClass: 'glass-chroma-pearl',
      titleColorClass: 'text-[#18354A]',
      subtitleColorClass: 'text-[#365C75]',
      iconWrapperClass:
        'bg-[#EDF4F7]/80 text-[#18354A] ring-1 ring-inset ring-white/90',
      arrowColorClass: 'text-[#365C75]',
      icon: <ReviewStarIcon className="w-[20px] h-[20px]" />,
      delay: 0.4,
    },
  ];

  const handleLinkClick = (key: BioLinkKey) => {
    trackBioLinkClick(key, true);
  };

  return (
    <nav aria-label="Canais de atendimento do Dr. Edson Marques" className="w-full space-y-3.5">
      {buttons.map((item) => (
        <motion.div
          key={item.channel.key}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.56,
            delay: shouldReduceMotion ? 0 : item.delay,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <a
            href={item.channel.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => handleLinkClick(item.channel.key)}
            className={`group block w-full min-h-[74px] glass-surface-base ${item.surfaceClass} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18354A]`}
          >
            <div className="relative z-10 flex items-center gap-3.5 w-full px-4 py-3.5 sm:px-5 sm:py-4">
              <span
                className={`shrink-0 flex items-center justify-center w-11 h-11 rounded-[14px] transition-transform duration-200 group-hover:scale-[1.03] ${item.iconWrapperClass}`}
              >
                {item.icon}
              </span>

              <span className="min-w-0 flex-1 text-left">
                <span
                  className={`block font-sans text-[15px] sm:text-[15.5px] font-semibold leading-snug tracking-[-0.01em] ${item.titleColorClass}`}
                >
                  {item.channel.title}
                </span>
                <span
                  className={`block mt-0.5 font-sans text-[12.5px] sm:text-[13px] font-normal leading-snug ${item.subtitleColorClass}`}
                >
                  {item.channel.subtitle}
                </span>
              </span>

              <span
                className={`shrink-0 flex items-center justify-center w-8 h-8 transition-transform duration-200 group-hover:translate-x-0.5 ${item.arrowColorClass}`}
              >
                <ArrowRightSleekIcon className="w-[18px] h-[18px]" />
              </span>
            </div>
          </a>
        </motion.div>
      ))}
    </nav>
  );
}
