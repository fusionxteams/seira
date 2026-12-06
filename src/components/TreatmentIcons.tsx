import type { SVGProps } from 'react';

export type TreatmentIconProps = SVGProps<SVGSVGElement>;

/**
 * Premium duotone clinical & aesthetic vector icons sourced from Iconify:
 * - Skin Treatments: icon-park-twotone:facial-mask
 * - Anti-Aging Solutions: solar:hourglass-bold-duotone
 * - Hair Treatments: healthicons:hair
 * - Cosmetic Surgery: solar:syringe-bold-duotone
 * - Semi-Permanent Makeup: icon-park-twotone:eyebrow
 * - Laser Treatments: kineticons:laser-duotone
 * - Obesity Treatment: solar:body-bold-duotone
 */

/** 01 · Skin Treatments (`icon-park-twotone:facial-mask`) */
export function SkinTreatmentIcon({
  strokeWidth: _strokeWidth,
  ...props
}: TreatmentIconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" {...props}>
      <path
        fill="currentColor"
        fillOpacity={0.22}
        stroke="currentColor"
        strokeWidth={3.4}
        strokeLinejoin="round"
        d="M10 15.114a3 3 0 0 1 1.991-2.825l11-3.929a3 3 0 0 1 2.018 0l11 3.929A3 3 0 0 1 38 15.114v16.49c0 .885-.39 1.725-1.092 2.264C34.468 35.742 28.434 40 24 40s-10.467-4.257-12.908-6.132A2.84 2.84 0 0 1 10 31.604z"
      />
      <path
        stroke="currentColor"
        strokeWidth={3.4}
        strokeLinecap="round"
        d="M10 28c-3.314 0-6-3.11-6-6.947S6.686 16 10 16m28 12c3.314 0 6-3.11 6-6.947S41.314 16 38 16"
      />
      <path
        stroke="currentColor"
        strokeWidth={3.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m16 25l8-4l8 4m-13 6l5-2l5 2"
      />
    </svg>
  );
}

/** 02 · Anti-Aging Solutions (`solar:hourglass-bold-duotone`) */
export function AntiAgingIcon({
  strokeWidth: _strokeWidth,
  ...props
}: TreatmentIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C7.86697 2 5.80046 2 5.19825 3.29918C5.14649 3.41086 5.10282 3.52686 5.06765 3.6461C4.65857 5.0333 6.11981 6.64111 9.0423 9.85674L11 12H13L14.9577 9.85674C17.8802 6.64111 19.3414 5.0333 18.9323 3.6461C18.8972 3.52686 18.8535 3.41086 18.8017 3.29918C18.1995 2 16.133 2 12 2Z"
      />
      <path
        fill="currentColor"
        fillOpacity={0.45}
        d="M5.19825 20.7008C5.80046 22 7.86697 22 12 22C16.133 22 18.1995 22 18.8017 20.7008C18.8535 20.5891 18.8972 20.4731 18.9323 20.3539C19.3414 18.9667 17.8802 17.3589 14.9577 14.1433L13 12H11L9.0423 14.1433C6.11981 17.3589 4.65857 18.9667 5.06765 20.3539C5.10282 20.4731 5.14649 20.5891 5.19825 20.7008Z"
      />
    </svg>
  );
}

/** 03 · Hair Treatments (`healthicons:hair`) */
export function HairTransplantIcon({
  strokeWidth: _strokeWidth,
  ...props
}: TreatmentIconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" {...props}>
      <g fill="currentColor">
        <path
          fillOpacity={0.65}
          d="M11.588 27.977a7.79 7.79 0 0 1 7.119 4.625c2.04 4.583 8.546 4.583 10.586 0a7.79 7.79 0 0 1 7.12-4.625H44v2h-7.588a5.79 5.79 0 0 0-5.292 3.437c-2.744 6.166-11.496 6.166-14.24 0a5.79 5.79 0 0 0-5.292-3.437H4v-2zm-3.839 6.992a1 1 0 1 1 0 1.998a1 1 0 0 1 0-1.998m3.502 0a1 1 0 1 1 0 1.998a1 1 0 0 1 0-1.998m25.498 0a.999.999 0 1 1 0 1.998a.999.999 0 0 1 0-1.998m3.502 0a1 1 0 1 1 0 1.998a1 1 0 0 1 0-1.998M5.999 31.973a1 1 0 1 1 0 2a1 1 0 0 1 0-2m3.501 0a.999.999 0 1 1 0 1.998a.999.999 0 0 1 0-1.998m3.501 0A1 1 0 1 1 13 33.972a1 1 0 0 1 .001-2m21.998.001a1 1 0 1 1 0 2a1 1 0 0 1 0-2m3.501 0a.999.999 0 1 1 0 1.998a.999.999 0 0 1 0-1.998m3.501 0A1 1 0 1 1 42 33.972a1 1 0 0 1 .001-2"
        />
        <path d="M30.74 10.164a1.01 1.01 0 0 1 1.405 1.303c-.113.246-.851 1.862-1.595 3.535a161 161 0 0 0-1.04 2.382c-.308.725-.501 1.215-.55 1.382l-.006.023c-.306 1.066-1.589 5.589-.727 9.47c.605 2.732.01 4.517-1.16 5.578c-1.09.986-2.453 1.133-3 1.133c-.532 0-2.033-.131-3.172-1.28c-1.21-1.22-1.72-3.271-.86-6.471c2.92-10.888 9.997-16.524 10.575-16.97z" />
      </g>
    </svg>
  );
}

/** 04 · Cosmetic Surgery (`solar:syringe-bold-duotone`) */
export function CosmeticSurgeryIcon({
  strokeWidth: _strokeWidth,
  ...props
}: TreatmentIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <g fill="currentColor" fillOpacity={0.45}>
        <path d="M17.8044 9.10999L14.8901 6.19562C14.0906 5.39614 13.6908 4.9964 13.2363 4.83096C12.7542 4.6555 12.2258 4.6555 11.7437 4.83096C11.2891 4.9964 10.8894 5.39614 10.0899 6.19562L5.54694 10.7386C3.41664 12.8689 3.41664 16.3228 5.54694 18.4531C7.67724 20.5834 11.1311 20.5834 13.2614 18.4531L17.8044 13.9101C18.6039 13.1107 19.0036 12.7109 19.1691 12.2563C19.3445 11.7743 19.3445 11.2458 19.1691 10.7638C19.0036 10.3092 18.6039 9.90946 17.8044 9.10999Z" />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M16.5561 3.23301C16.8667 2.92233 17.3705 2.92233 17.6811 3.23301L20.7669 6.31881C21.0776 6.6295 21.0776 7.13322 20.7669 7.4439C20.4563 7.75459 19.9525 7.75459 19.6418 7.4439L16.5561 4.3581C16.2454 4.04742 16.2454 3.5437 16.5561 3.23301Z"
        />
      </g>
      <path
        fill="currentColor"
        d="M5.02501 17.8496C5.18183 18.0601 5.35636 18.262 5.54747 18.4531C5.73836 18.644 5.93976 18.8179 6.15001 18.9746L4.35801 20.7676C4.04744 21.0782 3.54373 21.0779 3.23301 20.7676C2.92232 20.4569 2.92234 19.9533 3.23301 19.6426L5.02501 17.8496Z"
      />
      <path
        fill="currentColor"
        d="M10.7604 16.3379C11.071 16.0273 11.5747 16.0272 11.8854 16.3379L13.6315 18.084L13.2613 18.4531C13.0029 18.7116 12.725 18.939 12.4322 19.1348L10.7604 17.4629C10.4497 17.1522 10.4497 16.6486 10.7604 16.3379Z"
      />
      <path
        fill="currentColor"
        d="M11.1813 13.2871C11.492 12.9766 11.9956 12.9765 12.3063 13.2871L15.3668 16.3477L14.2418 17.4727L11.1813 14.4121C10.8706 14.1014 10.8706 13.5978 11.1813 13.2871Z"
      />
      <path
        fill="currentColor"
        d="M17.7291 13.9854L16.6041 15.1104L8.88926 7.39551L10.0143 6.27051L17.7291 13.9854Z"
      />
      <path
        fill="currentColor"
        d="M18.6607 6.46289L16.9088 8.21484L15.7838 7.08984L17.5357 5.33789L18.6607 6.46289Z"
      />
    </svg>
  );
}

/** 05 · Semi-Permanent Makeup (`icon-park-twotone:eyebrow`) */
export function SemiPermanentMakeupIcon({
  strokeWidth: _strokeWidth,
  ...props
}: TreatmentIconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" {...props}>
      <path
        fill="currentColor"
        fillOpacity={0.22}
        stroke="currentColor"
        strokeWidth={3.4}
        strokeLinejoin="round"
        d="M24 40c9.941 0 18-10 18-10s-8.059-10-18-10S6 30 6 30s8.059 10 18 10Z"
      />
      <path
        fill="currentColor"
        fillOpacity={0.35}
        stroke="currentColor"
        strokeWidth={3.4}
        strokeLinejoin="round"
        d="M24 34a4 4 0 1 0 0-8a4 4 0 0 0 0 8Zm4-28c-7 0-18 3.5-21 6s-1 7 1 6s15.2-5.8 20-7s11.667.833 14 2c-2.333-2-7-7-14-7Z"
      />
    </svg>
  );
}

/** 06 · Laser Treatments (`kineticons:laser-duotone`) */
export function LaserTreatmentIcon({
  strokeWidth: _strokeWidth,
  ...props
}: TreatmentIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <g
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity={0.22}
        strokeWidth={5.25}
      >
        <path d="m13 8 .95-.95" />
        <path d="M13.95 16.95 13 16" />
        <path d="M22 12h-9" />
        <path d="M4 12H2" />
        <path d="M4.05 16.95 5 16" />
        <path d="m5 8-.95-.95" />
        <path d="M9 12h.01" />
        <path d="M9 19v-2" />
        <path d="M9 7V5" />
      </g>
      <g
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.85}
      >
        <path d="m13 8 .95-.95" />
        <path d="M13.95 16.95 13 16" />
        <path d="M22 12h-9" />
        <path d="M4 12H2" />
        <path d="M4.05 16.95 5 16" />
        <path d="m5 8-.95-.95" />
        <path d="M9 12h.01" />
        <path d="M9 19v-2" />
        <path d="M9 7V5" />
      </g>
    </svg>
  );
}

/** 07 · Obesity Treatment (`solar:body-bold-duotone`) */
export function ObesityContourIcon({
  strokeWidth: _strokeWidth,
  ...props
}: TreatmentIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M7.04634 18.0611L9.42782 20.8641L15.584 2.15357L15.32 2.27785C15.2507 2.31047 15.1916 2.35956 15.1487 2.42026C13.6508 4.53585 10.3492 4.53585 8.85134 2.42026C8.80836 2.35956 8.74931 2.31047 8.68001 2.27785L8.41603 2.15357C7.97468 1.94578 7.45452 1.94644 7.02213 2.1703C6.43826 2.47259 5.60851 2.92561 5.03581 3.33647C4.88401 3.44537 4.7268 3.56815 4.56811 3.6994C3.51976 4.5665 2.99558 5.00004 3.00003 5.69048C3.00447 6.38092 3.59546 6.85789 4.77744 7.81185L4.98478 7.97919C5.53703 8.4249 5.81316 8.64776 5.96019 8.94876C6.10722 9.24977 6.10722 9.59221 6.10722 10.2771V15.5403C6.10722 16.2412 6.10722 16.5917 6.22802 16.9159C6.34881 17.2402 6.58132 17.5138 7.04634 18.0611Z"
      />
      <path
        fill="currentColor"
        fillOpacity={0.45}
        d="M11.9376 22H12.0622C12.8212 22 13.2008 22 13.5308 21.8506C13.8608 21.7013 14.0979 21.4222 14.5721 20.8641L16.9536 18.0611C17.4186 17.5138 17.6511 17.2402 17.7719 16.9159C17.8927 16.5917 17.8927 16.2412 17.8927 15.5403V10.2771C17.8927 9.59221 17.8927 9.24977 18.0397 8.94876C18.1868 8.64776 18.4629 8.4249 19.0151 7.97919L19.2225 7.81185C20.4044 6.85789 20.9954 6.38092 20.9999 5.69048C21.0043 5.00004 20.4802 4.5665 19.4318 3.6994C19.2731 3.56815 19.1159 3.44537 18.9641 3.33647C18.3914 2.92561 17.5617 2.47259 16.9778 2.1703C16.5454 1.94644 16.0252 1.94578 15.5839 2.15357L9.42773 20.8641C9.90191 21.4222 10.139 21.7013 10.469 21.8506C10.7991 22 11.1786 22 11.9376 22Z"
      />
    </svg>
  );
}
