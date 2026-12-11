import { DOCTOR_PROFILE } from '../config/doctorLinks';

export function InstitutionalFooter() {
  return (
    <footer className="w-full pt-8 pb-safe-bottom text-center">
      {/* Fine horizontal editorial divider */}
      <div
        aria-hidden="true"
        className="mx-auto mb-6 h-px w-full max-w-[320px] bg-gradient-to-r from-transparent via-[#8EADBF]/45 to-transparent"
      />

      <div className="space-y-1.5 text-[#365C75]">
        <p className="font-serif text-[19px] font-medium tracking-[-0.005em] text-[#18354A]">
          {DOCTOR_PROFILE.name}
        </p>
        <p className="font-sans text-[12px] font-medium tracking-[0.04em] text-[#365C75] tabular-nums">
          {DOCTOR_PROFILE.credentialsLine}
        </p>
        <p className="font-sans text-[12px] font-normal text-[#365C75]/90">
          {DOCTOR_PROFILE.specialtiesLine}
        </p>
        <p className="font-sans text-[12px] font-normal text-[#365C75]/85">
          {DOCTOR_PROFILE.locationLine}
        </p>
      </div>

      <p className="mt-3.5 font-sans text-[11px] font-normal text-[#365C75]/75">
        {DOCTOR_PROFILE.cfmNotice}
      </p>

      {/* Secondary fine divider before agency credit */}
      <div
        aria-hidden="true"
        className="mx-auto my-5 h-px w-28 bg-gradient-to-r from-transparent via-[#8EADBF]/45 to-transparent"
      />

      <div className="flex flex-col items-center">
        <a
          href={DOCTOR_PROFILE.agencyInstagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Gestão de tráfego pago e marketing por Skale Marketing — Instagram @skale.business"
          className="group glass-surface-base glass-chroma-pearl inline-flex flex-col items-center justify-center gap-2.5 w-full max-w-[340px] px-6 py-4 min-h-[44px] text-[#18354A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18354A]"
        >
          <span className="relative z-10 font-sans text-[13.5px] sm:text-[14px] font-bold tracking-[0.005em] leading-snug text-[#18354A] group-hover:text-[#365C75] transition-colors">
            {DOCTOR_PROFILE.agencyCreditText}
          </span>

          <div className="relative z-10 flex items-center justify-center h-11 sm:h-12 overflow-hidden">
            <img
              src="/assets/aistudio/5_c0724c72.png"
              alt="Skale Marketing"
              referrerPolicy="no-referrer"
              loading="eager"
              decoding="async"
              className="h-14 sm:h-16 w-auto object-contain grayscale contrast-125 mix-blend-multiply opacity-90 group-hover:opacity-100 transition-opacity duration-200"
            />
          </div>

          <span className="relative z-10 font-sans text-[12.5px] sm:text-[13px] font-semibold tracking-[0.03em] text-[#18354A] group-hover:text-[#365C75] transition-colors">
            {DOCTOR_PROFILE.agencyInstagramHandle}
          </span>
        </a>
      </div>
    </footer>
  );
}
