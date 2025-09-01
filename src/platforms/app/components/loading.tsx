export default function LoadingDock() {
  return (
    <div className="flex h-full items-center justify-center">
      <svg
        width="240"
        height="240"
        viewBox="0 0 240 240"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Dock frame */}
        <rect
          x="40"
          y="60"
          width="160"
          height="120"
          fill="none"
          stroke="var(--color-gray-400)"
          strokeWidth="4"
        />
        <rect
          x="40"
          y="170"
          width="160"
          height="10"
          fill="var(--color-gray-400)"
        />

        {/* Dock stripes */}
        <rect x="40" y="180" width="160" height="12" fill="url(#stripes)" />
        <defs>
          <pattern
            id="stripes"
            width="10"
            height="10"
            patternUnits="userSpaceOnUse"
            patternTransform="skewX(20)"
          >
            <rect width="5" height="10" fill="var(--color-gray-400)" />
          </pattern>
        </defs>

        {/* Rolling door */}
        <rect
          id="door"
          x="50"
          y="70"
          width="140"
          height="100"
          fill="var(--color-gray-200)"
        >
          <animate
            attributeName="y"
            values="70;120;70"
            dur="2s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="height"
            values="100;50;100"
            dur="2s"
            repeatCount="indefinite"
          />
        </rect>

        {/* Box */}
        <rect
          x="100"
          y="140"
          width="40"
          height="30"
          fill="var(--color-primary)"
          stroke="var(--color-base-content)"
          strokeWidth="2"
        >
          <animate
            attributeName="opacity"
            values="0;1;0"
            dur="2s"
            repeatCount="indefinite"
          />
        </rect>
        <line
          x1="120"
          y1="140"
          x2="120"
          y2="150"
          stroke="var(--color-base-content)"
          strokeWidth="1"
        />

        {/* Loading text */}
        <text
          x="120"
          y="220"
          textAnchor="middle"
          fontSize="20"
          fontFamily="Arial"
          fill="var(--color-base-content)"
        >
          LOADING
          <animate
            attributeName="opacity"
            values="1;0.3;1"
            dur="1.2s"
            repeatCount="indefinite"
          />
        </text>
      </svg>
    </div>
  );
}
