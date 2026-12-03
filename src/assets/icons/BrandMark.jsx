/**
 * Moxa-inspired 8-spoke geometric starburst icons (filled & outlined)
 * plus Figma craft icon.
 */
export function MoxaStarburst({ className = 'w-6 h-6', outlined = false }) {
  if (outlined) {
    return (
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M52 6H68V42.7L93.9 16.8L105.2 28.1L79.3 54H114V70H79.3L105.2 95.9L93.9 107.2L68 81.3V114H52V81.3L26.1 107.2L14.8 95.9L40.7 70H6V54H40.7L14.8 28.1L26.1 16.8L52 42.7V6Z"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinejoin="miter"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M52 6H68V42.7L93.9 16.8L105.2 28.1L79.3 54H114V70H79.3L105.2 95.9L93.9 107.2L68 81.3V114H52V81.3L26.1 107.2L14.8 95.9L40.7 70H6V54H40.7L14.8 28.1L26.1 16.8L52 42.7V6Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function BrandStarburstIcon({ className = 'w-5 h-5' }) {
  return <MoxaStarburst className={className} />;
}

export function FigmaCraftIcon({ className = 'w-7 h-7' }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M11 5.5C9.067 5.5 7.5 7.067 7.5 9C7.5 10.933 9.067 12.5 11 12.5H14.5V5.5H11Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M14.5 5.5H18C19.933 5.5 21.5 7.067 21.5 9C21.5 10.933 19.933 12.5 18 12.5H14.5V5.5Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M11 12.5C9.067 12.5 7.5 14.067 7.5 16C7.5 17.933 9.067 19.5 11 19.5H14.5V12.5H11Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M11 19.5C9.067 19.5 7.5 21.067 7.5 23C7.5 24.933 9.067 26.5 11 26.5C12.933 26.5 14.5 24.933 14.5 23V19.5H11Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="18" cy="16" r="3.5" stroke="#FF5A36" strokeWidth="2" />
    </svg>
  );
}
