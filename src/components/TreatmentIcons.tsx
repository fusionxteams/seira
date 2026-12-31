import { useId, type SVGProps } from 'react';

export type TreatmentIconProps = SVGProps<SVGSVGElement>;

/**
 * Full-color illustrated clinic & aesthetic SVGs sourced from
 * Streamline Ultimate Color (`streamline-ultimate-color` via Iconify).
 */

/** 01 · Skin Treatments — Clinical serum dropper & dermal clarity */
export function SkinTreatmentIcon(props: TreatmentIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      {/* Clinical glass dropper bottle */}
      <path
        fill="#e3e3e3"
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5.5 11.2a2.5 2.5 0 0 1 2.5-2.5h4a2.5 2.5 0 0 1 2.5 2.5v9.3a1.8 1.8 0 0 1-1.8 1.8H7.3a1.8 1.8 0 0 1-1.8-1.8z"
      />
      {/* Warm serum inside bottle */}
      <path
        fill="#ffdda1"
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5.5 14.5h9v6a1.8 1.8 0 0 1-1.8 1.8H7.3a1.8 1.8 0 0 1-1.8-1.8z"
      />
      {/* Label */}
      <path
        fill="#fff"
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M7.3 16.5h5.4v3.4H7.3z"
      />
      {/* Pipette collar & rubber bulb */}
      <path
        fill="#b2b2b2"
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8.3 6.2h3.4v2.5H8.3z"
      />
      <path
        fill="#c77f67"
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8.8 6.2V3.4a1.2 1.2 0 1 1 2.4 0v2.8z"
      />
      {/* Floating golden serum droplet & rejuvenation sparkle */}
      <path
        fill="#ffef5e"
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M18.8 12.2s2.2 2.4 2.2 3.8a2.2 2.2 0 1 1-4.4 0c0-1.4 2.2-3.8 2.2-3.8z"
      />
      <path
        stroke="#ff808c"
        strokeWidth="1.2"
        strokeLinecap="round"
        d="M18.8 5.2v2.8M17.4 6.6h2.8"
      />
    </svg>
  );
}

/** 02 · Anti-Aging Solutions (`streamline-ultimate-color:retouch-face`) */
export function AntiAgingIcon(props: TreatmentIconProps) {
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

/** 06 · Laser Treatments — Clinical medical laser handpiece & dermal target */
export function LaserTreatmentIcon(props: TreatmentIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      {/* Skin cross-section matching HairTransplantIcon */}
      <path
        fill="#ffdda1"
        d="M1.2 15.8h21.6V21a1.8 1.8 0 0 1-1.8 1.8H3A1.8 1.8 0 0 1 1.2 21z"
      />
      <path
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M1.2 15.8h21.6"
      />
      {/* Dermal stipple dots */}
      <circle cx="4" cy="18.6" r="0.45" fill="#191919" />
      <circle cx="7.5" cy="20.4" r="0.45" fill="#191919" />
      <circle cx="16.5" cy="20.4" r="0.45" fill="#191919" />
      <circle cx="20" cy="18.6" r="0.45" fill="#191919" />
      {/* Precision laser beam & dermal glow */}
      <path
        fill="#ffef5e"
        opacity="0.7"
        d="M12 10.6 9.4 15.8h5.2L12 10.6Z"
      />
      <path
        stroke="#ff808c"
        strokeWidth="1.35"
        strokeLinecap="round"
        d="M12 10.2v5.6M9.6 14.3l-.9-1.1M14.4 14.3l.9-1.1"
      />
      {/* Medical laser handpiece */}
      <path
        fill="#e3e3e3"
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9.4 1.5h5.2v5.4l-1.4 3h-2.4l-1.4-3z"
      />
      <path
        fill="#b2b2b2"
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M10.4 4.2h3.2v2.4h-3.2z"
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

/** 08 · Acupuncture — Realistic meridian needles in dermal tissue */
export function AcupunctureIcon(props: TreatmentIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      {/* Skin layer matching HairTransplantIcon */}
      <path
        fill="#ffdda1"
        d="M1.2 14.5h21.6V21a1.8 1.8 0 0 1-1.8 1.8H3A1.8 1.8 0 0 1 1.2 21z"
      />
      <path
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M1.2 14.5h21.6"
      />
      {/* Acupoint insertion rings */}
      <ellipse cx="7" cy="14.5" rx="1.2" ry="0.45" fill="#ff808c" />
      <ellipse cx="12" cy="14.5" rx="1.3" ry="0.5" fill="#ff808c" />
      <ellipse cx="17" cy="14.5" rx="1.2" ry="0.45" fill="#ff808c" />
      {/* Dermal stipple dots */}
      <circle cx="4" cy="18.2" r="0.45" fill="#191919" />
      <circle cx="9.5" cy="20.1" r="0.45" fill="#191919" />
      <circle cx="14.5" cy="20.1" r="0.45" fill="#191919" />
      <circle cx="20" cy="18.2" r="0.45" fill="#191919" />
      {/* Fine steel needles */}
      <path
        stroke="#191919"
        strokeLinecap="round"
        d="M7 14.5 5.4 6.2M12 14.5V4.2M17 14.5l1.6-8.3"
      />
      {/* Coiled copper/gold needle handles */}
      <path
        stroke="#c77f67"
        strokeWidth="2.2"
        strokeLinecap="round"
        d="M5.4 6.2 4.8 3.2M12 4.2V1.5M18.6 6.2l.6-3"
      />
      <path
        stroke="#191919"
        strokeLinecap="round"
        d="M5.4 6.2 4.8 3.2M12 4.2V1.5M18.6 6.2l.6-3"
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

/** 12 · Reflexology — Bent knee joint in Streamline skin-tone style */
export function ReflexologyIcon(props: TreatmentIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      {/* Warm-skin bent leg silhouette */}
      <path
        fill="#ffdda1"
        d="M6.4 2.8 15 8.6c1.6 1.1 2.2 3 2 5.2L16 21.6H8.6l.6-7.6c.1-.7-.2-1.2-.8-1.5L2.4 9.2z"
      />
      <path
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6.4 2.8 15 8.6c1.6 1.1 2.2 3 2 5.2L16 21.6M2.4 9.2l6 3.3c.6.3.9.8.8 1.5l-.6 7.6"
      />
      {/* Femur coming from top-left with rounded condyle */}
      <path
        fill="#fff"
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m3.8 5.6 5.4 3.1a2 2 0 0 1 2.6 2.1 2 2 0 0 1-3.1 1l-.9-.9-5-2.9z"
      />
      {/* Patella (kneecap) */}
      <path
        fill="#ffef5e"
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M13.5 9.6c1.3.4 2 1.8 1.7 3.3-.2.9-.8 1.4-1.5 1.1-.8-.3-1.3-1.1-1.3-2.1 0-1.1.4-2 1.1-2.3Z"
      />
      {/* Tibia & thin fibula going down */}
      <path
        fill="#fff"
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M10.8 14.3c1-.4 2.4-.2 3.1.5.5.5.3 1.4-.3 2.1l-.4 4.7h-2.1l-.2-4.8c-.4-.6-.5-2-.1-2.5Z"
      />
      <path
        fill="#e3e3e3"
        stroke="#191919"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9.1 15.8a.6.6 0 0 1 1.1.3l-.3 5.5H8.8z"
      />
      {/* 3 radiating joint lines matching reference */}
      <path
        stroke="#ff808c"
        strokeWidth="1.2"
        strokeLinecap="round"
        d="M17.2 7.4 19.1 5.6M18.6 10.6h2.6M18.2 13.8l2.2 1"
      />
    </svg>
  );
}
