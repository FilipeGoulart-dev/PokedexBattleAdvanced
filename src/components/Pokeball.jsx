export default function Pokeball({ size = 22, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <circle cx="16" cy="16" r="13" stroke="currentColor" strokeWidth="2.5" />
      <path d="M3 16h9m8 0h9" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="16" cy="16" r="4.5" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}
