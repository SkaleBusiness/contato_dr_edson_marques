import { useEffect } from 'react';
import { MotionConfig, motion, useReducedMotion } from 'motion/react';
import { GlassActionButtons } from './components/GlassActionButtons';
import { HeroPortrait } from './components/HeroPortrait';
import { InstitutionalFooter } from './components/InstitutionalFooter';
import { DOCTOR_PROFILE } from './config/doctorLinks';
import { initPrivacySafeAnalytics } from './utils/analytics';

function BioPageContent() {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    initPrivacySafeAnalytics();
  }, []);

  return (
    <div className="relative w-full overflow-x-clip bg-[#FAF8F5] flex flex-col items-center justify-start sm:min-h-screen sm:py-8 sm:px-4">
      {/* Organic luminous gradient mesh canvas (pure radial gradients, zero heavy GPU blur stalls) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
        style={{
          background: [
            'radial-gradient(68% 42% at 14% 8%, rgba(212, 229, 238, 0.72) 0%, rgba(237, 244, 247, 0) 72%)',
            'radial-gradient(62% 45% at 88% 44%, rgba(230, 217, 201, 0.68) 0%, rgba(242, 235, 226, 0) 74%)',
            'radial-gradient(72% 44% at 32% 94%, rgba(212, 229, 238, 0.52) 0%, rgba(230, 217, 201, 0.28) 52%, rgba(250, 248, 245, 0) 78%)',
            'linear-gradient(165deg, #EDF4F7 0%, #FAF8F5 36%, #F2EBE2 70%, #EDF4F7 100%)',
          ].join(', '),
        }}
      />

      {/* Centered mobile-first column (max 500px on desktop), natural document flow */}
      <main className="relative z-10 w-full max-w-[500px] flex flex-col sm:rounded-[32px] sm:overflow-hidden sm:glass-desktop-frame bg-gradient-to-b from-[#FAF8F5]/40 via-[#FAF8F5]/70 to-[#F2EBE2]/65">
        <HeroPortrait />

        {/* Professional Identification overlapping seamlessly into the portrait dissolve */}
        <section
          aria-label="Identificação profissional"
          className="relative z-10 -mt-9 px-5 sm:px-8 text-center"
        >
          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.45,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="font-serif text-[34px] sm:text-[38px] font-medium leading-[1.08] tracking-[-0.01em] text-[#18354A] text-balance"
          >
            {DOCTOR_PROFILE.name}
          </motion.h1>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.42,
              delay: shouldReduceMotion ? 0 : 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-2 space-y-1"
          >
            <p className="font-sans text-[13px] sm:text-[13.5px] font-medium tracking-[0.025em] text-[#365C75]">
              {DOCTOR_PROFILE.specialtiesLine}
            </p>
            <p className="font-sans text-[12px] font-normal tracking-[0.055em] text-[#365C75]/90 tabular-nums">
              {DOCTOR_PROFILE.credentialsLine}
            </p>
            <p className="font-sans text-[12px] font-medium tracking-[0.03em] text-[#18354A]/80">
              {DOCTOR_PROFILE.locationLine}
            </p>
          </motion.div>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.42,
              delay: shouldReduceMotion ? 0 : 0.09,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-3 mx-auto max-w-[355px] font-serif italic text-[17.5px] sm:text-[18.5px] font-normal leading-[1.4] text-[#18354A]/90 text-balance"
          >
            {DOCTOR_PROFILE.tagline}
          </motion.p>
        </section>

        {/* Primary Glass Chroma CTAs */}
        <div className="mt-6 px-5 sm:px-8">
          <GlassActionButtons />
        </div>

        {/* Institutional Footer — rendered immediately for effortless single-scroll */}
        <div className="px-5 sm:px-8">
          <InstitutionalFooter />
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BioPageContent />
    </MotionConfig>
  );
}
