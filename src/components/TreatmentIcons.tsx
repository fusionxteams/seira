import type { SVGProps } from 'react';

export type TreatmentIconProps = SVGProps<SVGSVGElement>;

/**
 * Verified open-source domain icons sourced from Iconify (`uix`, `healthicons`, `iconoir`).
 * All icons inherit `currentColor` cleanly for both badge emblems and background watermarks.
 */

/** 01 · Skin Treatments (`uix:facial-treatment`) */
export function SkinTreatmentIcon({
  strokeWidth = 1.5,
  ...props
}: TreatmentIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <g
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={strokeWidth}
      >
        <path d="M17.012 12.662q.242-.638.365-1.309T17.5 10q0-.184-.009-.368t-.027-.367t-.045-.365t-.063-.363t-.081-.359t-.098-.355t-.115-.35t-.133-.343t-.149-.337q-.079-.166-.166-.328q-.086-.163-.181-.321t-.197-.311t-.212-.301t-.226-.29q-.117-.142-.241-.279q-.124-.136-.254-.266t-.266-.254t-.279-.241q-.142-.116-.29-.226t-.301-.212t-.311-.197t-.321-.181t-.328-.166q-.167-.079-.337-.149q-.17-.071-.343-.133t-.35-.115t-.355-.098t-.359-.081t-.363-.063t-.365-.045t-.367-.027T10 2.5t-.368.009t-.367.027t-.365.045t-.363.063t-.359.081t-.355.098t-.35.115t-.343.133t-.337.149t-.328.166q-.163.086-.321.181t-.311.197t-.301.212t-.29.226t-.279.241t-.266.254t-.254.266t-.241.279t-.226.29t-.212.301t-.197.311t-.181.321t-.166.328q-.079.167-.149.337q-.071.17-.133.343t-.115.35t-.098.355t-.081.359t-.063.363t-.045.365t-.027.367T2.5 10t.009.368t.027.367t.045.365t.063.363t.081.359t.098.355t.115.35t.133.343t.149.337q.079.166.166.328q.086.163.181.321t.197.311t.212.301t.226.29t.241.279q.124.136.254.266t.266.254q.137.124.279.241t.29.226t.301.212t.311.197t.321.181t.328.166q.167.079.337.149q.17.071.343.133t.35.115t.355.098t.359.081t.363.063t.365.045t.367.027t.368.009q.678 0 1.345-.122q.667-.121 1.302-.361m2.239-1.327q.427-.366.794-.792" />
        <path d="M5.25 9q1.5 1.5 3 0m3.5 0q1.5 1.5 3 0m3.75 6q.5 3 3.5 3.5q-3 .5-3.5 3.5q-.5-3-3.5-3.5q3-.5 3.5-3.5" />
      </g>
    </svg>
  );
}

/** 02 · Anti-Aging Solutions (`uix:anti-aging`) */
export function AntiAgingIcon({
  strokeWidth = 1.5,
  ...props
}: TreatmentIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <g
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={strokeWidth}
      >
        <path d="m19.498 10.688l.002-.188C19.5 6.25 16.25 3 12 3C8 3 5 5.75 5 9.75l-1.5 3.5c-.25.5.1 1 .75 1H5v2.25c0 1.1.9 2 2 2h2v3m6-3.5a3 3 0 1 0 3-3" />
        <path d="M19.5 13.5L18 15l1.5 1.5" />
      </g>
    </svg>
  );
}

/** 03 · Hair Treatments (`healthicons:hair-outline`) */
export function HairTransplantIcon({
  strokeWidth: _strokeWidth,
  ...props
}: TreatmentIconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" {...props}>
      <g fill="currentColor">
        <path d="M11.589 27.944a7.79 7.79 0 0 1 7.119 4.622c2.04 4.581 8.543 4.581 10.584 0a7.79 7.79 0 0 1 7.12-4.622H44v2h-7.589a5.79 5.79 0 0 0-5.292 3.436c-2.745 6.163-11.493 6.163-14.238 0a5.79 5.79 0 0 0-5.292-3.436H4v-2zm-3.841 6.987a.999.999 0 1 1-.001 1.998a.999.999 0 0 1 .001-1.998m3.504 0a1 1 0 0 1 0 1.997a.999.999 0 0 1 0-1.997m25.496 0a.999.999 0 1 1-.001 1.998a.999.999 0 0 1 .001-1.998m3.504 0a1 1 0 0 1 0 1.997a.999.999 0 0 1 0-1.997" />
        <path
          fillRule="evenodd"
          d="M30.738 10.127a1.007 1.007 0 0 1 1.407 1.301c-.113.246-.851 1.866-1.595 3.543c-.373.84-.745 1.69-1.04 2.387c-.308.726-.501 1.217-.55 1.384c-.292 1.017-1.603 5.576-.734 9.486c.606 2.729.012 4.513-1.16 5.573c-1.088.985-2.452 1.132-2.999 1.132c-.532 0-2.032-.13-3.172-1.28c-1.21-1.219-1.72-3.267-.86-6.465c2.92-10.879 9.997-16.528 10.574-16.976zm-2.674 5.529a32.85 32.85 0 0 0-6.098 12.05c-.76 2.828-.165 4.022.348 4.54c.584.588 1.428.687 1.753.687c.312 0 1.093-.103 1.658-.614c.482-.437 1.05-1.397.548-3.657c-.993-4.473.487-9.5.766-10.473c.09-.31.34-.928.63-1.611c.121-.287.255-.598.395-.922"
          clipRule="evenodd"
        />
        <path d="M5.999 31.938a.999.999 0 1 1 0 1.998a.999.999 0 0 1 0-1.998m3.501 0a.999.999 0 1 1 0 1.998a.999.999 0 0 1 0-1.998m3.501 0a.999.999 0 1 1 0 1.998a.999.999 0 0 1 0-1.998m21.998 0a.999.999 0 1 1 0 1.998a.999.999 0 0 1 0-1.998m3.501 0a.999.999 0 1 1 0 1.998a.999.999 0 0 1 0-1.998m3.501 0a.999.999 0 1 1 0 1.998a.999.999 0 0 1 0-1.998" />
      </g>
    </svg>
  );
}

/** 04 · Cosmetic Surgery (`uix:scalpel`) */
export function CosmeticSurgeryIcon({
  strokeWidth = 1.5,
  ...props
}: TreatmentIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <g
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={strokeWidth}
      >
        <path d="M10.75 11.25L18.25 5c.5-.5 1.25-.5 2 .25c.5.5.25 1.25-.25 2l-7.5 6.25Z" />
        <path d="m10.5 11l-4.25 3.75c-2.25 1.75-2.5 4-1.25 5.5l7.75-6.5Z" />
      </g>
    </svg>
  );
}

/** 05 · Semi-Permanent Makeup (`uix:eyebrow`) */
export function SemiPermanentMakeupIcon({
  strokeWidth = 1.5,
  ...props
}: TreatmentIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <g
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={strokeWidth}
      >
        <path d="M3 15q9-10 18 0q-9 10-18 0" />
        <path d="M4 7q8-6 16-1M9.75 15a2.25 2.25 0 1 0 4.5 0a2.25 2.25 0 1 0-4.5 0" />
      </g>
    </svg>
  );
}

/** 06 · Laser Treatments (`uix:laser-beam`) */
export function LaserTreatmentIcon({
  strokeWidth = 1.5,
  ...props
}: TreatmentIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={strokeWidth}
        d="M5.125 8.5h1.75A2.625 2.625 0 0 1 9.5 11.125v1.75A2.625 2.625 0 0 1 6.875 15.5h-1.75A2.625 2.625 0 0 1 2.5 12.875v-1.75A2.625 2.625 0 0 1 5.125 8.5M9.5 12h5.75M18 12h3.5m-4.25-2l2.5-2.5m-2.5 6.5l2.5 2.5"
      />
    </svg>
  );
}

/** 07 · Obesity Treatment (`iconoir:waist`) */
export function ObesityContourIcon({
  strokeWidth = 1.5,
  ...props
}: TreatmentIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <g
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={strokeWidth}
      >
        <path d="M18.4 4s-1.6 3.75-1.6 6.857c0 .995.34 1.827.8 2.656c.528.954 1.214 1.903 1.717 3.09A8.5 8.5 0 0 1 20 20M5.6 4s1.6 3.75 1.6 6.857c0 .995-.34 1.827-.8 2.656c-.528.954-1.214 1.903-1.717 3.09A8.5 8.5 0 0 0 4 20m2.4-6.487h11.2" />
        <path d="M4.683 16.604S10.4 17.714 12 20c1.6-2.286 7.317-3.396 7.317-3.396" />
      </g>
    </svg>
  );
}
