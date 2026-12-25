type IconProps = {
  className?: string;
};

export function IconWrench({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M14.7 6.3a4 4 0 0 0-5.6 5.6L4 17l3 3 5.1-5.1a4 4 0 0 0 5.6-5.6l-2.5 2.5-2.5-2.5 2.5-2.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconPdf({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path d="M14 3v5h5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8.5 13h7M8.5 16.5h5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function IconBox({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M3.5 7.5 12 3l8.5 4.5v9L12 21 3.5 16.5v-9Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path d="M12 12 3.5 7.5M12 12l8.5-4.5M12 12v9" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function IconCalendar({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3.5" y="5" width="17" height="15.5" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 3.5V7M16 3.5V7M3.5 10h17" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function IconCar({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 14.5 6.2 9A2 2 0 0 1 8.1 7.7h7.8A2 2 0 0 1 17.8 9L20 14.5"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path d="M3.5 14.5h17V18a1 1 0 0 1-1 1h-1.2a1.8 1.8 0 0 1-3.6 0H9.3a1.8 1.8 0 0 1-3.6 0H4.5a1 1 0 0 1-1-1v-3.5Z" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function IconInvoice({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 3.5h12v17l-2-1.2-2 1.2-2-1.2-2 1.2-2-1.2-2 1.2v-17Z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M9 8h6M9 11.5h6M9 15h3.5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function IconFleet({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3 16V9.5L5.5 6h8L16 9.5V16" stroke="currentColor" strokeWidth="1.6" />
      <path d="M16 10h3.2L21 13v3h-5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="7" cy="17.5" r="1.6" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17.5" cy="17.5" r="1.6" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function IconShield({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3.5 5 6.2v5.3c0 4.3 2.8 7.4 7 8.9 4.2-1.5 7-4.6 7-8.9V6.2L12 3.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path d="m9 12 2 2 4-4.2" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function IconMenu({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

export function IconClose({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

export function IconCheck({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m5 12.5 4.2 4.2L19 7.5" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}
