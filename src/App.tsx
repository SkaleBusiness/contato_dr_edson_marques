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
    <div className="relative min-h-dvh w-full overflow-x-hidden bg-[#FAF8F5] flex flex-col items-center justify-start sm:py-8 sm:px-4">
      {/* Organic luminous gradient mesh canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(165deg, #EDF4F7 0%, #FAF8F5 36%, #F2EBE2 70%, #EDF4F7 100%)',
          }}
        />
        <div
          className="ambient-orb-one absolute -top-28 -left-24 w-[440px] h-[440px] rounded-full blur-[90px]"
          style={{
            background:
              'radial-gradient(circle, rgba(212, 229, 238, 0.78) 0%, rgba(237, 244, 247, 0) 72%)',
          }}
        />
        <div
          className="ambient-orb-two absolute top-[34%] -right-28 w-[420px] h-[420px] rounded-full blur-[95px]"
          style={{
            background:
              'radial-gradient(circle, rgba(230, 217, 201, 0.72) 0%, rgba(242, 235, 226, 0) 74%)',
          }}
        />
        <div
          className="ambient-orb-one absolute -bottom-32 left-[12%] w-[460px] h-[380px] rounded-full blur-[95px]"
          style={{
            background:
              'radial-gradient(circle, rgba(212, 229, 238, 0.56) 0%, rgba(230, 217, 201, 0.35) 48%, rgba(250, 248, 245, 0) 76%)',
          }}
        />
      </div>

      {/* Centered mobile-first column (max 500px on desktop) */}
      <main className="relative z-10 w-full max-w-[500px] min-h-dvh sm:min-h-0 flex flex-col sm:rounded-[32px] sm:overflow-hidden sm:glass-desktop-frame bg-gradient-to-b from-[#FAF8F5]/40 via-[#FAF8F5]/70 to-[#F2EBE2]/65">
        <HeroPortrait />

        {/* Professional Identification overlapping seamlessly into the portrait dissolve */}
        <section
          aria-label="Identificação profissional"
          className="relative z-10 -mt-9 px-5 sm:px-8 text-center"
        >
          <motion.h1
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.62,
              delay: shouldReduceMotion ? 0 : 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="font-serif text-[34px] sm:text-[38px] font-medium leading-[1.08] tracking-[-0.01em] text-[#18354A] text-balance"
          >
            {DOCTOR_PROFILE.name}
          </motion.h1>

          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: shouldReduceMotion ? 0 : 0.14,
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
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.58,
              delay: shouldReduceMotion ? 0 : 0.19,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-3.5 mx-auto max-w-[355px] font-serif italic text-[17.5px] sm:text-[18.5px] font-normal leading-[1.4] text-[#18354A]/90 text-balance"
          >
            {DOCTOR_PROFILE.tagline}
          </motion.p>
        </section>

        {/* Primary Glass Chroma CTAs */}
        <div className="mt-7 px-5 sm:px-8">
          <GlassActionButtons />
        </div>

        {/* Institutional Footer */}
        <div className="mt-auto px-5 sm:px-8">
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
