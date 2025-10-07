import type { SVGProps } from "react";

export function CampusConnectLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      width="1em"
      height="1em"
      {...props}
    >
      <g fill="currentColor">
        <path d="M128 24a104 104 0 1 0 104 104A104.11 104.11 0 0 0 128 24Zm0 192a88 88 0 1 1 88-88a88.1 88.1 0 0 1-88 88Z" />
        <path d="M168 100a40 40 0 0 0-80 0a8 8 0 0 0 16 0a24 24 0 1 1 24 24a8 8 0 0 0 0 16a40 40 0 0 0 40-40Z" />
        <path d="M152 152a8 8 0 0 0-8 8a16 16 0 0 1-32 0a8 8 0 0 0-16 0a32 32 0 0 0 64 0a8 8 0 0 0-8-8Z" />
      </g>
    </svg>
  );
}
