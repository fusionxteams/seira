import type { SVGProps } from 'react';

export type TreatmentIconProps = SVGProps<SVGSVGElement>;

/** 01 · Skin Treatments: serene profile contour with cheek glow sparkle */
export function SkinTreatmentIcon({
  strokeWidth = 1.55,
  ...props
}: TreatmentIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M13.5 3.5c-4 0-6.8 3.2-6.8 8.2 0 2.8.8 5.6 1.8 8.8" />
      <path d="M13.5 3.5c2 0 3.3 1.4 3.5 3.2l1.8 3.6-1.6.9c.1 1.4-.3 2.3-1 3l.4 1.3c-.4 1-1.3 1.5-2.6 1.6-1.4.1-2.5.8-2.8 3.4" />
      <path d="M19.5 4.2v2.8M18.1 5.6h2.8" />
    </svg>
  );
}

/** 02 · Anti-Aging Solutions: facial contour with upward firming lift strokes */
export function AntiAgingIcon({
  strokeWidth = 1.55,
  ...props
}: TreatmentIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M14.5 4.2C9.6 4.2 6.8 7.6 6.8 12.6c0 4 2.5 7.2 6.2 7.8" />
      <path d="M11.8 16.8c2-1 3.7-2.8 4.8-5.6" />
      <path d="M14.3 11.6l2.3-.4.4 2.3" />
      <path d="M10.4 12.2c1.3-.8 2.4-2 3.2-3.8" />
      <path d="M11.6 8.8l2-.4.4 2" />
    </svg>
  );
}

/** 03 · Hair Treatments: scalp horizon with three rooted FUE hair follicles */
export function HairTransplantIcon({
  strokeWidth = 1.55,
  ...props
}: TreatmentIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {/* Scalp surface line */}
      <path d="M3.5 16.2c5.4-1.3 11.6-1.3 17 0" />
      {/* Growing hair shafts descending into rooted follicle bulbs */}
      <path d="M7.6 18.2c-.1-3.1-.4-6.3-1.6-10" />
      <circle cx="7.6" cy="19.5" r="1.2" />
      <path d="M12 18.2c0-4.2.4-8.6-.2-13.7" />
      <circle cx="12" cy="19.6" r="1.3" />
      <path d="M16.4 18.2c.2-3 .5-6 1.6-9.8" />
      <circle cx="16.4" cy="19.5" r="1.2" />
    </svg>
  );
}

/** 04 · Cosmetic Surgery: aesthetic facial profile framed by precision symmetry caliper */
export function CosmeticSurgeryIcon({
  strokeWidth = 1.55,
  ...props
}: TreatmentIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M9.6 4.2c2.2 0 3.5 1.4 3.6 3.3l1.7 3.2-1.6.9c.1 1.4-.3 2.4-1 3.1l.4 1.2c-.5 1.1-1.5 1.6-3.1 1.7" />
      <path d="M9.6 4.2C6.8 5 5.4 7.7 5.4 11.4c0 3 1 5.6 2 8.4" />
      {/* Aesthetic proportion guide bracket */}
      <path d="M16.5 5h2.8v2.8M16.5 19h2.8v-2.8M19.3 10.2v3.6" />
    </svg>
  );
}

/** 05 · Semi-Permanent Makeup: microbladed arched eyebrow above calm closed eyelid */
export function SemiPermanentMakeupIcon({
  strokeWidth = 1.55,
  ...props
}: TreatmentIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {/* Sculpted brow arch */}
      <path d="M3.5 10.8C6.6 6.8 12.2 5.7 20.5 8.5c-4.6.2-8.2 1.2-11.8 3.1-1.7.9-3.6.3-5.2-.8Z" />
      {/* Feathered hair strokes */}
      <path d="M7.6 10.4l1-2" />
      <path d="M11 9.3l1-2.1" />
      <path d="M14.4 8.9l.9-1.7" />
      {/* Closed eyelid & lashes */}
      <path d="M5.5 15.6c3.4 2.4 9.6 2.4 13 0" />
      <path d="M8 16.9l-.6 1.2M12 17.5v1.4M16 16.9l.6 1.2" />
    </svg>
  );
}

/** 06 · Laser Treatments: focused laser handpiece emitting converging beam onto skin target */
export function LaserTreatmentIcon({
  strokeWidth = 1.55,
  ...props
}: TreatmentIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {/* Laser handpiece */}
      <path d="M8.5 3.5h7l-1.5 4.8h-4L8.5 3.5Z" />
      {/* Focused laser beam */}
      <path d="M10.8 8.3L12 15.6l1.2-7.3" />
      {/* Targeted skin horizon & impact dot */}
      <path d="M4.5 19.6c4.6-1.1 10.4-1.1 15 0" />
      <circle cx="12" cy="17.2" r="1.4" />
      <path d="M8 14.8l-1.5-.9M16 14.8l1.5-.9" />
    </svg>
  );
}

/** 07 · Obesity Treatment: sculpted hourglass waist contour with inch-loss inward arrows */
export function ObesityContourIcon({
  strokeWidth = 1.55,
  ...props
}: TreatmentIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {/* Hourglass waist contours */}
      <path d="M6.8 4.2c1.6 2.4 2.4 4.9 2.4 7.8s-.8 5.4-2.4 7.8" />
      <path d="M17.2 4.2c-1.6 2.4-2.4 4.9-2.4 7.8s.8 5.4 2.4 7.8" />
      {/* Measuring tape curve at waist */}
      <path d="M9.1 12.2c1.8.9 4 .9 5.8 0" />
      {/* Inward inch-loss arrows */}
      <path d="M2.8 12h3.4M4.8 10.4L6.2 12l-1.4 1.6" />
      <path d="M21.2 12h-3.4M19.2 10.4L17.8 12l1.4 1.6" />
    </svg>
  );
}
