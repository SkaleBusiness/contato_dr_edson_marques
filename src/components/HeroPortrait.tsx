import { useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

export function HeroPortrait() {
  const [imageError, setImageError] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 360], [0, shouldReduceMotion ? 0 : 18]);

  return (
    <div className="relative w-full h-[41svh] min-h-[290px] max-h-[410px] sm:h-[395px] overflow-hidden select-none">
      {/* Subtle pearlescent backdrop behind portrait */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#D4E5EE] via-[#E6D9C9]/70 to-[#FAF8F5]"
      />

      {!imageError ? (
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
          style={{ y: parallaxY }}
          className="relative w-full h-full will-change-transform"
        >
          <img
            src="/assets/aistudio/image_da34913e.png"
            alt="Dr. Edson Marques, médico especialista em Reprodução Humana, Obstetrícia e FIV em Rio Verde – GO"
            referrerPolicy="no-referrer"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover object-[50%_14%]"
          />
        </motion.div>
      ) : (
        <div
          aria-label="Retrato institucional Dr. Edson Marques"
          className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-[#D4E5EE] via-[#EDF4F7] to-[#E6D9C9]"
        >
          <span className="font-serif text-5xl font-medium tracking-wider text-[#18354A]/45">
            EM
          </span>
        </div>
      )}

      {/* Diffuse peripheral light halo (left, right, and top atmospheric softness) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 85% at 50% 35%, rgba(250, 248, 245, 0) 56%, rgba(237, 244, 247, 0.36) 86%, rgba(242, 235, 226, 0.55) 100%)',
        }}
      />

      {/* Imperceptible editorial bottom dissolve blending light blue, beige, and off-white */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[54%]"
        style={{
          background:
            'linear-gradient(180deg, rgba(212, 229, 238, 0) 0%, rgba(212, 229, 238, 0.24) 24%, rgba(230, 217, 201, 0.56) 52%, rgba(242, 235, 226, 0.86) 76%, rgba(250, 248, 245, 0.98) 92%, #FAF8F5 100%)',
        }}
      />

      {/* Delicate pearlescent mist right at the seam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#FAF8F5] via-[#FAF8F5]/85 to-transparent"
      />
    </div>
  );
}
