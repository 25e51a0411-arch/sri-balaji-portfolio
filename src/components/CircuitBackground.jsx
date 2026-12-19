export default function CircuitBackground({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 1200 900"
        preserveAspectRatio="none"
        className="h-full w-full opacity-[0.22] dark:opacity-[0.14]"
        fill="none"
      >
        <path
          d="M20 120H250L310 180H520M980 60H840L780 120H630M40 720H210L280 650H470M1180 740H960L880 660H690"
          stroke="currentColor"
          strokeWidth="1.4"
          className="circuit-trace"
        />
        <path
          d="M120 20V180L180 240V430M1080 20V210L1010 280V520M80 880V760L170 670V520M1120 880V770L1030 680V500"
          stroke="currentColor"
          strokeWidth="1"
          className="circuit-trace"
        />
        <circle cx="250" cy="120" r="4" className="circuit-dot" fill="currentColor" />
        <circle cx="520" cy="180" r="4" className="circuit-dot" fill="currentColor" />
        <circle cx="840" cy="60" r="4" className="circuit-dot" fill="currentColor" />
        <circle cx="470" cy="650" r="4" className="circuit-dot" fill="currentColor" />
        <circle cx="960" cy="740" r="4" className="circuit-dot" fill="currentColor" />
      </svg>
    </div>
  );
}