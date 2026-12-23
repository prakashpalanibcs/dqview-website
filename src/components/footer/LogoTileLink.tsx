import Image from "next/image";
import type { ReactElement } from "react";

interface LogoTileLinkProps {
  href: string;
  logoSrc: string;
  /** Says where the link goes, because the tile shows only a logo. */
  label: string;
  onClick?: () => void;
}

/** Square footer tile that shows a logo and opens an outside site in a new tab. */
export default function LogoTileLink({ href, logoSrc, label, onClick }: LogoTileLinkProps): ReactElement {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      title={label}
      onClick={onClick}
      className="flex size-12 items-center justify-center rounded-lg border border-gray-300 bg-slate-50 transition-[border-color,box-shadow] hover:border-accent hover:shadow-[0_6px_18px_rgba(139,92,246,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-light"
    >
      <Image src={logoSrc} alt="" width={26} height={26} unoptimized />
      <span className="sr-only">{label} (opens in a new tab)</span>
    </a>
  );
}
