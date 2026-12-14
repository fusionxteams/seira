import { useId, type SVGProps } from 'react';

export type TreatmentIconProps = SVGProps<SVGSVGElement>;

/**
 * Full-color illustrated clinic & aesthetic SVGs sourced from
 * Streamline Ultimate Color (`streamline-ultimate-color` via Iconify).
 */

/** 01 · Skin Treatments (`streamline-ultimate-color:retouch-face`) */
export function SkinTreatmentIcon(props: TreatmentIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        fill="#c77f67"
        d="M12 22.857c4.404.058 8.774-.753 10.669-2.397a.966.966 0 0 0 .153-1.287c-2.618-3.692-2.618-9.143-2.618-9.143A8.376 8.376 0 0 0 12 1.622a8.375 8.375 0 0 0-8.204 8.407s0 5.451-2.618 9.143a.965.965 0 0 0 .154 1.287C3.225 22.1 7.596 22.915 12 22.857"
      />
      <path
        fill="#e3bfb3"
        d="M4.024 8.121A13.06 13.06 0 0 1 12 5.55a13.06 13.06 0 0 1 7.976 2.573A8.32 8.32 0 0 0 12 1.624A8.32 8.32 0 0 0 4.024 8.12"
      />
      <path
        fill="#ffdda1"
        d="M17.687 10.408a6.5 6.5 0 0 1-5.688-3.305a6.5 6.5 0 0 1-6.273 3.276v3.444a6.467 6.467 0 0 0 6.273 6.139a6.467 6.467 0 0 0 6.274-6.14V10.38q-.29.03-.587.029"
      />
      <path
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M17.687 10.408a6.5 6.5 0 0 1-5.688-3.305a6.5 6.5 0 0 1-6.273 3.276v3.444a6.467 6.467 0 0 0 6.273 6.139a6.467 6.467 0 0 0 6.274-6.14V10.38q-.29.03-.587.029"
      />
      <path
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M13.822 15.515a2.935 2.935 0 0 1-3.52 0"
      />
      <path
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15.378 2.383A7.9 7.9 0 0 0 12 1.623a8.375 8.375 0 0 0-8.204 8.407s0 5.451-2.618 9.143a.965.965 0 0 0 .154 1.287c1.893 1.64 6.263 2.455 10.667 2.397c4.404.058 8.774-.753 10.668-2.397a.965.965 0 0 0 .154-1.287c-2.617-3.692-2.617-9.143-2.617-9.143c0-.722-.092-1.439-.276-2.136m-4.55-2.411h3.86m-1.93-1.93v3.86m2.414-4.825h2.895M21.17 1.14v2.896"
      />
    </svg>
  );
}

/** 02 · Anti-Aging Solutions (`streamline-ultimate-color:body-care-cream`) */
export function AntiAgingIcon(props: TreatmentIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        fill="#e3e3e3"
        d="M5.304 10.857s0-5.261 6.696-5.261c3.252 0 4.431-1.382 5.3-2.753a.478.478 0 0 1 .834.049c1.508 3.129 1.376 5.751-.395 7.965z"
      />
      <path
        fill="#ffbfc5"
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21.087 13.726v-.956a1.913 1.913 0 0 0-1.913-1.913H4.826a1.913 1.913 0 0 0-1.913 1.913v.956z"
      />
      <path
        fill="#ff808c"
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M23 19.465a1.913 1.913 0 0 1-1.913 1.913H2.913A1.913 1.913 0 0 1 1 19.466v-5.26a.48.48 0 0 1 .478-.479h21.044a.48.48 0 0 1 .478.478z"
      />
      <path
        fill="#fff"
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19.174 15.64H4.826v3.825h14.348z"
      />
      <path
        fill="#fff"
        d="M11.93 8.401c4.199 0 5.72-1.785 6.84-3.552c.02-.03.053-.044.077-.07q-.273-.975-.713-1.887a.478.478 0 0 0-.834-.049c-.868 1.37-2.048 2.753-5.3 2.753c-5.876 0-6.595 4.05-6.683 5.042C6.577 9.405 8.613 8.4 11.93 8.4"
      />
      <path
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5.304 10.857s0-5.261 6.696-5.261c3.252 0 4.431-1.382 5.3-2.753a.478.478 0 0 1 .834.049c1.508 3.129 1.376 5.751-.395 7.965z"
      />
    </svg>
  );
}

/** 03 · Hair Treatments (`streamline-ultimate-color:hair-skin`) */
export function HairTransplantIcon(props: TreatmentIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        fill="gray"
        d="M15.052 1.654a.476.476 0 0 0-.723-.56C12.056 2.78 8.044 6.161 8.667 10.8a3.525 3.525 0 0 0 3.357 3.332a3.296 3.296 0 0 0 3.3-3.332c0-2.6-2.814-2.886-.272-9.147"
      />
      <path
        fill="#ffdda1"
        d="M1.078 11.284h4.768a.49.49 0 0 1 .475.457a5.699 5.699 0 0 0 11.36 0a.49.49 0 0 1 .475-.457h4.766V21.1a1.9 1.9 0 0 1-1.9 1.9H2.979a1.9 1.9 0 0 1-1.9-1.9z"
      />
      <path
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M22.922 11.284h-4.768a.474.474 0 0 0-.474.438a5.698 5.698 0 0 1-11.363 0a.475.475 0 0 0-.475-.438H1.078"
      />
      <path
        fill="#6b6b6b"
        d="M12.81 11.47a3.525 3.525 0 0 1-3.357-3.333a7.2 7.2 0 0 1-.03-1.668a7.46 7.46 0 0 0-.76 4.332a3.526 3.526 0 0 0 3.357 3.332a3.3 3.3 0 0 0 3.304-3.332a3.4 3.4 0 0 0-.033-.475a3.25 3.25 0 0 1-2.482 1.143"
      />
      <path
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15.052 1.654a.476.476 0 0 0-.723-.56C12.056 2.78 8.044 6.161 8.667 10.8a3.525 3.525 0 0 0 3.357 3.332a3.296 3.296 0 0 0 3.3-3.332c0-2.6-2.814-2.886-.272-9.147M1.315 21.263a.236.236 0 0 1 .238.235"
      />
      <path
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M1.078 21.499a.236.236 0 0 1 .238-.236m0 .471a.236.236 0 0 1-.238-.235"
      />
      <path
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M1.553 21.499a.236.236 0 0 1-.238.235m2.375-3.768a.236.236 0 0 1 .237.236m-.474-.005a.236.236 0 0 1 .237-.235m0 .471a.24.24 0 0 1-.219-.145a.2.2 0 0 1-.018-.09"
      />
      <path
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3.927 18.197a.237.237 0 0 1-.237.236m3.324 2.83a.236.236 0 0 1 .238.235m-.476.001a.236.236 0 0 1 .238-.236m0 .471a.236.236 0 0 1-.238-.235m.476 0a.236.236 0 0 1-.238.235m2.374-3.768a.236.236 0 0 1 .238.236m-.476-.005a.236.236 0 0 1 .238-.235m0 .471a.24.24 0 0 1-.219-.145a.2.2 0 0 1-.018-.09"
      />
      <path
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9.626 18.197a.237.237 0 0 1-.238.236m5.224 2.83a.237.237 0 0 1 .237.235m-.474.001a.237.237 0 0 1 .237-.236m0 .471a.237.237 0 0 1-.238-.235m.476 0a.236.236 0 0 1-.238.235m2.374-3.768a.236.236 0 0 1 .238.236m-.475-.005a.236.236 0 0 1 .237-.235m0 .471a.24.24 0 0 1-.22-.145a.2.2 0 0 1-.017-.09"
      />
      <path
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M17.224 18.197a.236.236 0 0 1-.238.236m3.324 2.83a.237.237 0 0 1 .237.235m-.474.001a.23.23 0 0 1 .147-.218a.2.2 0 0 1 .09-.018m0 .471a.237.237 0 0 1-.237-.235m.475 0a.24.24 0 0 1-.238.235M1.315 14.188a.237.237 0 0 1 .238.237"
      />
      <path
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M1.078 14.425a.237.237 0 0 1 .238-.237m0 .472a.236.236 0 0 1-.238-.235"
      />
      <path
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M1.553 14.425a.236.236 0 0 1-.238.235m18.995-.472a.237.237 0 0 1 .238.237m-.475 0a.237.237 0 0 1 .237-.237m0 .472a.237.237 0 0 1-.237-.235m.475 0a.24.24 0 0 1-.238.235m2.375 3.306a.237.237 0 0 1 .237.236m-.475-.005a.236.236 0 0 1 .238-.235m0 .471a.24.24 0 0 1-.22-.145a.2.2 0 0 1-.018-.09"
      />
      <path
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M22.922 18.197a.24.24 0 0 1-.147.218a.2.2 0 0 1-.09.018"
      />
    </svg>
  );
}

/** 04 · Cosmetic Surgery (`streamline-ultimate-color:medical-instrument-scalpel`) */
export function CosmeticSurgeryIcon(props: TreatmentIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        fill="#e3e3e3"
        d="m8.544 14.115l-7.401 7.4a.478.478 0 0 0 .065.732c.886.617 3 1.614 5.306-.693A4.44 4.44 0 0 0 7.53 18.51c0-2.029 2.367-3.043 2.367-3.043"
      />
      <path
        fill="#fff"
        d="M1.143 21.516a.477.477 0 0 0 .065.731a4.07 4.07 0 0 0 2.122.75l2.831-6.503z"
      />
      <path
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m8.544 14.115l-7.401 7.4a.478.478 0 0 0 .065.732c.886.617 3 1.614 5.306-.693A4.44 4.44 0 0 0 7.53 18.51c0-2.029 2.367-3.043 2.367-3.043"
      />
      <path
        fill="gray"
        d="M22.438 1.565a1.913 1.913 0 0 1 0 2.704l-11.19 11.199a.956.956 0 0 1-1.352 0l-1.353-1.353a.957.957 0 0 1 0-1.352l11.19-11.198a1.91 1.91 0 0 1 2.705 0"
      />
      <path
        fill="#b2b2b2"
        d="M9.928 14.148L21.117 2.949a1.91 1.91 0 0 1 1.817-.496a1.903 1.903 0 0 0-3.2-.888L8.543 12.767a.957.957 0 0 0 0 1.353l1.352 1.348l.02.012a.956.956 0 0 1 .012-1.332"
      />
      <path
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M22.438 1.565a1.913 1.913 0 0 1 0 2.704l-11.19 11.199a.956.956 0 0 1-1.352 0l-1.353-1.353a.957.957 0 0 1 0-1.352l11.19-11.198a1.91 1.91 0 0 1 2.705 0"
      />
    </svg>
  );
}

/** 05 · Semi-Permanent Makeup (`streamline-ultimate-color:make-up-lipstick`) */
export function SemiPermanentMakeupIcon(props: TreatmentIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        fill="#b2b2b2"
        d="m8.53 11.127l5.787 5.787a.51.51 0 0 1 0 .723L9.254 22.7a1.023 1.023 0 0 1-1.447 0l-5.063-5.063a1.023 1.023 0 0 1 0-1.447l5.063-5.063a.51.51 0 0 1 .724 0"
      />
      <path
        fill="gray"
        d="m11.623 14.22l-6.147 6.148l2.332 2.333a1.023 1.023 0 0 0 1.446 0l5.064-5.064a.51.51 0 0 0 0-.723z"
      />
      <path
        fill="#b2b2b2"
        d="m8.892 11.49l3.98-3.978a.51.51 0 0 1 .722 0l4.337 4.338a.51.51 0 0 1 0 .723l-3.978 3.98z"
      />
      <path
        fill="gray"
        d="m15.964 9.88l-4.34 4.34l2.332 2.332l3.975-3.979a.51.51 0 0 0 0-.723z"
      />
      <path
        fill="#ffbfc5"
        d="m13.956 7.872l6.721-6.722a.511.511 0 0 1 .874.362v5.58a1.02 1.02 0 0 1-.3.724l-3.682 3.682z"
      />
      <path
        fill="#ff808c"
        d="m15.964 9.88l1.609 1.61l3.683-3.682c.191-.192.3-.452.3-.724V4.293z"
      />
      <path
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m13.956 7.872l6.721-6.722a.511.511 0 0 1 .874.362v5.58a1.02 1.02 0 0 1-.3.724l-3.682 3.682zM8.53 11.127l5.787 5.787a.51.51 0 0 1 0 .723L9.254 22.7a1.023 1.023 0 0 1-1.447 0l-5.063-5.063a1.023 1.023 0 0 1 0-1.447l5.063-5.063a.51.51 0 0 1 .724 0"
      />
      <path
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m8.892 11.49l3.98-3.978a.51.51 0 0 1 .722 0l4.337 4.338a.51.51 0 0 1 0 .723l-3.978 3.98zm4.34-1.447l-1.446 1.446"
      />
    </svg>
  );
}

/** 06 · Laser Treatments (`iconoven:laser-pointer` styled in Streamline palette) */
export function LaserTreatmentIcon(props: TreatmentIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        fill="#e3e3e3"
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m5.1 20.1l-1.2-1.2q-1.06-1.06 0-2.12l4.88-4.88q1.06-1.06 2.12 0l1.2 1.2q1.06 1.06 0 2.12L7.22 20.1q-1.06 1.06-2.12 0"
      />
      <path
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m6.5 17.5 2-2"
      />
      <path
        stroke="#ff808c"
        strokeWidth={1.35}
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m13 11 3.75-3.75"
      />
      <circle
        cx="19"
        cy="5"
        r="2.2"
        fill="#ffef5e"
        stroke="#191919"
        strokeWidth={1}
      />
      <path
        stroke="#ff808c"
        strokeWidth={1.1}
        strokeLinecap="round"
        d="M19 1.3v.9M22.7 5h-.9M15.3 5h.9"
      />
    </svg>
  );
}

/** 07 · Obesity Treatment (`icon-park:waistline` styled in Streamline palette) */
export function ObesityContourIcon(props: TreatmentIconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" {...props}>
      <path
        fill="#ffdda1"
        d="M10 5C11.8558 8.27796 14.971 15.2575 15 22C15.0089 24.0646 14.6814 26.107 13.9995 28.0141C12.1815 33.0986 9.4545 36.0423 9 43H39C38.5455 36.0423 35.8185 33.0986 34.0005 28.0141C33.3186 26.107 32.9911 24.0646 33 22C33.029 15.2575 36.1442 8.27796 38 5Z"
      />
      <path
        stroke="#ff808c"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2.4}
        d="M13 31C16.0556 32.5092 26.2 34.6222 35 31"
      />
      <circle cx="24" cy="25.412" r="2" fill="#191919" />
      <path
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2.2}
        d="M10 5C11.8558 8.27796 14.971 15.2575 15 22C15.0089 24.0646 14.6814 26.107 13.9995 28.0141C12.1815 33.0986 9.4545 36.0423 9 43"
      />
      <path
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2.2}
        d="M38 5C36.1442 8.27796 33.029 15.2575 33 22C32.9911 24.0646 33.3186 26.107 34.0005 28.0141C35.8185 33.0986 38.5455 36.0423 39 43"
      />
      <path
        stroke="#ff808c"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2.2}
        d="M8 18C8 18 9 20 9 22C9 23.6102 8 26 8 26M40 18C40 18 39 20 39 22C39 23.6102 40 26 40 26"
      />
    </svg>
  );
}

/** 08 · Acupuncture (`streamline-ultimate-color:yoga-meditate`) */
export function AcupunctureIcon(props: TreatmentIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        fill="#66e1ff"
        d="M21.937 10.614a1.435 1.435 0 0 0-1.758 1.013a1.396 1.396 0 0 1-1.483.85c-.836 0-2.25-1.345-2.997-2.983a1.44 1.44 0 0 0-1.307-.842H9.61a1.43 1.43 0 0 0-1.308.842c-.745 1.638-2.16 2.983-2.996 2.983a1.396 1.396 0 0 1-1.483-.85a1.436 1.436 0 1 0-2.774.745a4.28 4.28 0 0 0 4.257 2.975a4.17 4.17 0 0 0 3.348-1.435v4.077l-2.487-.68a1.435 1.435 0 1 0-.756 2.77l1.38.376a1.435 1.435 0 0 0 1.289 2.492l3.92-1.07l3.926 1.07a1.435 1.435 0 0 0 1.288-2.492l1.38-.377a1.435 1.435 0 0 0-.755-2.769l-2.491.68v-4.077a4.17 4.17 0 0 0 3.347 1.435a4.276 4.276 0 0 0 4.254-2.975a1.435 1.435 0 0 0-1.013-1.758"
      />
      <path
        fill="#c2f3ff"
        d="M5.306 13.912c3.347 0 3.347-3.347 6.695-3.347c3.347 0 3.347 3.347 6.694 3.347c2.063 0 3.037-1.817 3.48-3.21a1.435 1.435 0 0 0-1.996.925a1.396 1.396 0 0 1-1.484.85c-.835 0-2.25-1.345-2.997-2.983a1.44 1.44 0 0 0-1.306-.842H9.609a1.43 1.43 0 0 0-1.308.842c-.745 1.638-2.16 2.984-2.995 2.984a1.396 1.396 0 0 1-1.484-.85a1.435 1.435 0 0 0-1.996-.926c.443 1.393 1.417 3.21 3.48 3.21"
      />
      <path
        fill="#ffdda1"
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12.002 6.739c2.208 0 3.589-2.391 2.484-4.304A2.87 2.87 0 0 0 12.001 1C9.794 1 8.413 3.392 9.518 5.304a2.87 2.87 0 0 0 2.485 1.435"
      />
      <path
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6.508 22.361c.342.512.973.748 1.567.586l3.922-1.07m.653-2.8l4.032 1.1a1.434 1.434 0 1 1-.754 2.768l-10.52-2.869a1.435 1.435 0 0 1 .76-2.767l2.491.68v-4.077a4.17 4.17 0 0 1-3.352 1.435a4.276 4.276 0 0 1-4.254-2.975a1.436 1.436 0 1 1 2.773-.745c.243.588.851.937 1.48.85c.837 0 2.251-1.345 2.998-2.983a1.44 1.44 0 0 1 1.307-.842h4.782a1.43 1.43 0 0 1 1.308.842c.747 1.638 2.162 2.983 2.997 2.983a1.396 1.396 0 0 0 1.484-.85a1.436 1.436 0 0 1 2.774.745a4.28 4.28 0 0 1-4.26 2.975a4.17 4.17 0 0 1-3.347-1.435v4.077l2.492-.68a1.435 1.435 0 0 1 1.293 2.487M8.653 12.478v1.434m6.696-1.434v1.434"
      />
    </svg>
  );
}

/** 09 · Counselling (`streamline-ultimate-color:team-chat`) */
export function CounsellingIcon(props: TreatmentIconProps) {
  const maskId = useId();
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <mask
        id={maskId}
        width="22"
        height="22"
        x="1"
        y="1"
        maskUnits="userSpaceOnUse"
        style={{ maskType: 'luminance' }}
      >
        <path fill="#fff" d="M1 1h22v22H1z" />
      </mask>
      <g mask={`url(#${maskId})`}>
        <path
          fill="#ff808c"
          d="M12.458 14.292a.917.917 0 0 0-.916.916v4.584a.917.917 0 0 0 .916.916h1.375v1.834l2.292-1.834h5.5a.917.917 0 0 0 .916-.916v-4.584a.917.917 0 0 0-.916-.916z"
        />
        <path
          fill="#ffef5e"
          d="M11.542 1.458a.917.917 0 0 1 .916.917v4.583a.917.917 0 0 1-.916.917h-1.375v2.292L7.875 7.875h-5.5a.917.917 0 0 1-.916-.917V2.375a.917.917 0 0 1 .916-.917z"
        />
        <path
          fill="#fff9bf"
          d="M2.375 1.458a.917.917 0 0 0-.916.917v4.583a.917.917 0 0 0 .916.917h.589L9.38 1.458z"
        />
        <path
          fill="#ffbfc5"
          d="M12.458 14.292a.917.917 0 0 0-.916.916v4.584a.917.917 0 0 0 .916.916h.589l6.416-6.416z"
        />
        <path
          stroke="#191919"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12.458 14.292a.917.917 0 0 0-.916.916v4.584a.917.917 0 0 0 .916.916h1.375v1.834l2.292-1.834h5.5a.917.917 0 0 0 .916-.916v-4.584a.917.917 0 0 0-.916-.916zm-.916-12.834a.917.917 0 0 1 .916.917v4.583a.917.917 0 0 1-.916.917h-1.375v2.292L7.875 7.875h-5.5a.917.917 0 0 1-.916-.917V2.375a.917.917 0 0 1 .916-.917zm1.833 14.667h6.875m-6.875 1.833h4.583"
        />
        <path
          fill="#66e1ff"
          stroke="#191919"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M14.292 12.458a3.973 3.973 0 0 1 4.125-4.125a3.973 3.973 0 0 1 4.125 4.125z"
        />
        <path
          fill="#c77f67"
          stroke="#191919"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21.141 3.823a3.26 3.26 0 0 1-1.576.385a3.45 3.45 0 0 1-3.099-1.934a2.75 2.75 0 0 1 4.675 1.55"
        />
        <path
          fill="#ffdda1"
          stroke="#191919"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21.167 4.208a2.75 2.75 0 1 1-4.703-1.934a3.45 3.45 0 0 0 3.098 1.934a3.26 3.26 0 0 0 1.577-.385q.027.193.027.385"
        />
        <path
          fill="#66e1ff"
          stroke="#191919"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M1.458 22.542a3.974 3.974 0 0 1 4.125-4.125a3.973 3.973 0 0 1 4.125 4.125z"
        />
        <path
          fill="#c77f67"
          stroke="#191919"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8.308 13.925a3.25 3.25 0 0 1-1.55.367a3.45 3.45 0 0 1-3.107-1.953a2.75 2.75 0 0 1 4.657 1.586"
        />
        <path
          fill="#ffdda1"
          stroke="#191919"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8.334 14.292a2.75 2.75 0 1 1-4.685-1.953a3.45 3.45 0 0 0 3.108 1.953a3.24 3.24 0 0 0 1.549-.367q.027.181.028.367"
        />
        <path
          stroke="#191919"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.65 12.34v-.01m6.517-9.038H3.29m4.585 1.833H3.292"
        />
      </g>
    </svg>
  );
}

/** 10 · Physiotherapy (`streamline-ultimate-color:medical-specialty-back`) */
export function PhysiotherapyIcon(props: TreatmentIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        fill="#66e1ff"
        d="m17.321 10.747l-.363-1.09a2.87 2.87 0 0 0-2.722-1.963H9.763a2.87 2.87 0 0 0-2.722 1.963l-.363 1.09a2.87 2.87 0 0 0 .262 2.383l.398.662a1.23 1.23 0 0 0 1.052.597q.13-.004.255-.034v1.947h6.692v-1.95q.134.034.27.037a1.23 1.23 0 0 0 1.052-.597l.397-.662a2.87 2.87 0 0 0 .265-2.383"
      />
      <path
        fill="#ffdda1"
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M20.608 19.172a2.391 2.391 0 1 0 0-4.782a2.391 2.391 0 0 0 0 4.782M12 5.782A2.391 2.391 0 1 0 12 1a2.391 2.391 0 0 0 0 4.782"
      />
      <path
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9.13 21.085H1.002m21.997 0h-6.695M2.914 14.39v1.913m1.913-1.913v1.913m6.695-1.913v1.913"
      />
      <path
        fill="#ffdda1"
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M14.818 16.302H2.436a1.435 1.435 0 1 0 0 2.87h9.844l-1.02 1.625a1.439 1.439 0 0 0 1.537 2.167c.372-.085.695-.314.898-.636l2.39-3.826a1.44 1.44 0 0 0-1.267-2.2"
      />
      <path
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m8.652 11.042l.796 1.483a1.23 1.23 0 1 1-2.11 1.266l-.398-.661a2.87 2.87 0 0 1-.262-2.384l.363-1.09a2.87 2.87 0 0 1 2.722-1.962h4.472a2.87 2.87 0 0 1 2.723 1.962l.363 1.09a2.87 2.87 0 0 1-.262 2.384l-.397.661a1.23 1.23 0 0 1-2.11-1.266l.795-1.483"
      />
    </svg>
  );
}

/** 11 · General Physician (`streamline-ultimate-color:monitor-heart-beat`) */
export function GeneralPhysicianIcon(props: TreatmentIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        fill="#ffbfc5"
        d="M18.481 15.935a40 40 0 0 1-6.2 6.37a.48.48 0 0 1-.578.019a31.7 31.7 0 0 1-6.657-6.389a16.4 16.4 0 0 1-2.218-3.826a11 11 0 0 1-.871-4.146C1.957.043 10.867-.53 12 6.835c1.133-7.366 10.044-6.792 10.044.563a11.1 11.1 0 0 1-1.191 4.71a16 16 0 0 1-2.372 3.827"
      />
      <path
        fill="#ff808c"
        d="M12 15.478a16.8 16.8 0 0 1-8.74-2.401a17.3 17.3 0 0 0 1.786 2.858a31.7 31.7 0 0 0 6.657 6.389a.48.48 0 0 0 .578-.02a40 40 0 0 0 6.2-6.369a17.3 17.3 0 0 0 1.738-2.551A16.9 16.9 0 0 1 12 15.478"
      />
      <path
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M1 14.023h5.5a.48.48 0 0 0 .383-.191l.885-1.18a.478.478 0 0 1 .78.02l1.082 1.626a.48.48 0 0 0 .825-.051l1.473-2.946a.478.478 0 0 1 .888.082l1.238 4.332a.478.478 0 0 0 .887.083l.753-1.505a.48.48 0 0 1 .428-.265H23"
      />
      <path
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M20.853 12.109a11.1 11.1 0 0 0 1.19-4.71c0-7.356-8.91-7.93-10.043-.564C10.867-.531 1.957.043 1.957 7.963a11 11 0 0 0 .87 4.146m2.219 3.826a31.7 31.7 0 0 0 6.656 6.389a.48.48 0 0 0 .579-.02a40 40 0 0 0 6.2-6.369"
      />
    </svg>
  );
}

/** 12 · Reflexology (`streamline-ultimate-color:medical-specialty-feet`) */
export function ReflexologyIcon(props: TreatmentIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        fill="gray"
        d="m8.443 13.365l.417.14a3.89 3.89 0 0 1 2.66 3.69v1.74A3.963 3.963 0 0 0 15.348 23a3.963 3.963 0 0 0 3.826-4.065v-5.978A7.195 7.195 0 0 0 12 5.783H9.673a3.891 3.891 0 0 0-1.23 7.582"
      />
      <path
        fill="#b2b2b2"
        d="M7.216 12.179a3.89 3.89 0 0 1 3.891-3.891h2.327a7.16 7.16 0 0 1 5.389 2.462a7.2 7.2 0 0 0-6.824-4.967H9.673a3.884 3.884 0 0 0-2.417 6.93a4 4 0 0 1-.04-.534"
      />
      <path
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m8.443 13.365l.417.14a3.89 3.89 0 0 1 2.66 3.69v1.74A3.963 3.963 0 0 0 15.348 23a3.963 3.963 0 0 0 3.826-4.065v-5.978A7.195 7.195 0 0 0 12 5.783H9.673a3.891 3.891 0 0 0-1.23 7.582"
      />
      <path
        fill="gray"
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6.738 4.826a1.913 1.913 0 1 0 0-3.826a1.913 1.913 0 0 0 0 3.826M12 3.87A1.435 1.435 0 1 0 12 1a1.435 1.435 0 0 0 0 2.87m4.782.956a1.435 1.435 0 1 0 0-2.87a1.435 1.435 0 0 0 0 2.87"
      />
    </svg>
  );
}
