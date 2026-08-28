type FacebookIconProps = {
  size?: number;
  className?: string;
};

export function FacebookIcon({ size = 16, className }: FacebookIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M13.5 21v-8.15h2.73l.41-3.17h-3.14V7.67c0-.92.25-1.54 1.57-1.54h1.68V3.3C16.44 3.21 15.52 3.15 14.45 3.15c-2.24 0-3.77 1.37-3.77 3.88v2.65H8v3.17h2.68V21z" />
    </svg>
  );
}
