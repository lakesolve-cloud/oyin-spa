import oyinLogo from "@/assets/oyin-logo.png";
import { isFestiveActive } from "@/lib/festive";

/**
 * Site logo. During the festive season the logo artwork is cropped to its
 * visible area (the source PNG has a lot of empty padding) and a Santa hat
 * is drawn on the therapist's head. Outside the season it renders exactly
 * as before.
 *
 * The SVG uses the source PNG's 500×500 coordinate space, so the hat lines
 * up with the artwork at any size.
 */

// Visible area of the 500×500 logo artwork (x, y, width, height)
const CROP = { x: 65, y: 150, w: 370, h: 170 };

const SantaHat = () => (
  <g transform="rotate(-14 141 186)">
    {/* hat body */}
    <path
      d="M123 188 C 124 168, 136 152, 156 150 C 170 149, 180 156, 186 168 C 177 163, 166 164, 162 172 C 159 178, 159 184, 160 188 Z"
      fill="#C1272D"
    />
    {/* soft shading */}
    <path
      d="M150 152 C 166 150, 178 156, 184 166 C 176 162, 167 162, 162 168 C 160 160, 156 155, 150 152 Z"
      fill="#8E1B21"
      opacity="0.55"
    />
    {/* fur trim */}
    <rect x="118" y="182" width="47" height="12" rx="6" fill="#FBF8F2" />
    {/* pom-pom */}
    <circle cx="187" cy="170" r="7" fill="#FBF8F2" />
  </g>
);

interface LogoProps {
  /** Height of the logo, e.g. "h-12" */
  className?: string;
  /** Class used for the non-festive logo (keeps the original sizing) */
  plainClassName: string;
}

const Logo = ({ className = "h-12", plainClassName }: LogoProps) => {
  if (!isFestiveActive()) {
    return <img src={oyinLogo} alt="Oyin Massage & Spa" className={plainClassName} />;
  }

  return (
    <span
      className={`relative block overflow-hidden ${className}`}
      style={{ aspectRatio: `${CROP.w} / ${CROP.h}` }}
      role="img"
      aria-label="Oyin Massage & Spa"
    >
      <img
        src={oyinLogo}
        alt=""
        className="absolute max-w-none"
        style={{
          width: `${(500 / CROP.w) * 100}%`,
          left: `${(-CROP.x / CROP.w) * 100}%`,
          top: `${(-CROP.y / CROP.h) * 100}%`,
        }}
      />
      <svg
        viewBox={`${CROP.x} ${CROP.y} ${CROP.w} ${CROP.h}`}
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
      >
        <SantaHat />
      </svg>
    </span>
  );
};

export default Logo;
