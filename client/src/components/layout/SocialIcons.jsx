export default function SocialIcons({ inFooter = false, light = false }) {
  const linkTone = light
    ? 'text-slate-500 hover:text-[#1d5fd6] hover:[filter:none]'
    : 'text-[rgba(215,228,255,0.74)] hover:text-white hover:[filter:drop-shadow(0_0_10px_rgba(78,130,255,0.7))]'

  return (
    <div
      className={`inline-flex items-center ${inFooter ? 'gap-4' : 'gap-[18px] max-[780px]:gap-[14px]'}`}
      aria-label="Social links"
    >
      <a
        href="https://www.facebook.com/share/1A85ukrPQW/"
        target="_blank"
        rel="noreferrer"
        aria-label="Facebook"
        className={`inline-flex items-center justify-center [transition:color_0.18s_ease,transform_0.18s_ease,filter_0.18s_ease] hover:-translate-y-px ${linkTone}`}
      >
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
        </svg>
      </a>
      <a
        href="https://www.instagram.com/zonorthohealthcare?hvrq=MW94MzVjazhpOWR1bQ=="
        target="_blank"
        rel="noreferrer"
        aria-label="Instagram"
        className={`inline-flex items-center justify-center [transition:color_0.18s_ease,transform_0.18s_ease,filter_0.18s_ease] hover:-translate-y-px ${linkTone}`}
      >
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      </a>
      <a
        href="https://www.google.com/maps/search/?api=1&query=Rajawat+bhawan+Station+Road+Namli+Ratlam+Madhya+Pradesh+457222"
        target="_blank"
        rel="noreferrer"
        aria-label="Google Maps"
        className={`inline-flex items-center justify-center [transition:color_0.18s_ease,transform_0.18s_ease,filter_0.18s_ease] hover:-translate-y-px ${linkTone}`}
      >
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="M21.35 11.1h-9.18v2.73h5.51c-.24 1.28-.95 2.36-2.02 3.09v2.56h3.27c1.92-1.76 3.02-4.36 3.02-7.44 0-.32-.03-.63-.08-.94h-.52z" />
          <path d="M12.17 22c2.73 0 5.02-.9 6.69-2.44l-3.27-2.56c-.9.61-2.06.97-3.42.97-2.63 0-4.86-1.78-5.66-4.17H3.14v2.64C4.8 19.74 8.21 22 12.17 22z" />
          <path d="M6.51 13.8a5.98 5.98 0 0 1 0-3.8V7.36H3.14a9.99 9.99 0 0 0 0 9.08l3.37-2.64z" />
          <path d="M12.17 5.83c1.49 0 2.82.51 3.87 1.52l2.9-2.9C17.18 2.82 14.9 2 12.17 2 8.21 2 4.8 4.26 3.14 7.36L6.51 10c.8-2.39 3.03-4.17 5.66-4.17z" />
        </svg>
      </a>
    </div>
  )
}
