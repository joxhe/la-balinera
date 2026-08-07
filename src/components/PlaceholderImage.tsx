type PlaceholderImageProps = {
  label: string;
  className?: string;
};

// Sustituir por next/image con fotos reales del almacén cuando estén disponibles
// (ver checklist de assets pendientes en GUIA-LANDING-LA-BALINERA.md).
export function PlaceholderImage({ label, className = "" }: PlaceholderImageProps) {
  return (
    <div
      className={`placeholder-grid relative flex items-end border border-line p-4 ${className}`}
    >
      <span className="rounded-md border border-line bg-white px-2.5 py-1.5 font-mono text-xs text-ink-soft">
        {label}
      </span>
    </div>
  );
}
