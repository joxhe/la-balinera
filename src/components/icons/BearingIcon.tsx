type BearingIconProps = {
  size?: number;
  className?: string;
};

export function BearingIcon({ size = 20, className }: BearingIconProps) {
  return (
    <svg
      viewBox="0 0 22 22"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="11" cy="11" r="8.2" />
      <circle cx="11" cy="11" r="4.4" />
      <circle cx="11" cy="4.1" r="1" fill="currentColor" stroke="none" />
      <circle cx="16.9" cy="7.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="16.9" cy="14.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="5.1" cy="14.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="5.1" cy="7.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
