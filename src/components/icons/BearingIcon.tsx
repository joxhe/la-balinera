type BearingIconProps = {
  size?: number;
  className?: string;
};

/** Rodamiento visto de frente: pista exterior, pista interior y seis bolas. */
export function BearingIcon({ size = 24, className }: BearingIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="12" cy="5" r="1.4" />
      <circle cx="18.06" cy="8.5" r="1.4" />
      <circle cx="18.06" cy="15.5" r="1.4" />
      <circle cx="12" cy="19" r="1.4" />
      <circle cx="5.94" cy="15.5" r="1.4" />
      <circle cx="5.94" cy="8.5" r="1.4" />
    </svg>
  );
}
