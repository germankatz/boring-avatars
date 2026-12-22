import React from 'react';
import { hashCode, getBoolean, getRandomColor } from '../utilities';
import { Layer } from './layer';
import type { AvatarProps } from './types';

const SIZE = 90;
const COLORS = 5;

function generateColors(name: string, colors: string[]) {
  const numFromName = hashCode(name);
  const range = colors && colors.length;
  const colorsShuffle = Array.from({ length: COLORS }, (_, i) =>
    getRandomColor(numFromName + i, colors, range),
  );
  const colorsList = [];
  colorsList[0] = colorsShuffle[0];
  colorsList[1] = colorsShuffle[1];
  colorsList[2] = colorsShuffle[1];
  colorsList[3] = colorsShuffle[2];
  colorsList[4] = colorsShuffle[2];
  colorsList[5] = colorsShuffle[3];
  colorsList[6] = colorsShuffle[3];
  colorsList[7] = colorsShuffle[0];
  colorsList[8] = colorsShuffle[4];

  return colorsList;
}

const AvatarRing = ({
  name,
  colors,
  title,
  square,
  size,
  interactive,
  ...otherProps
}: AvatarProps) => {
  const ringColors = generateColors(name, colors);
  const maskID = React.useId();
  const direction = getBoolean(hashCode(name), 1) ? 1 : -1;
  const spin = (degrees: number) => `rotate(${direction * degrees}deg)`;
  const center: [number, number] = [SIZE / 2, SIZE / 2];

  return (
    <svg
      viewBox={'0 0 ' + SIZE + ' ' + SIZE}
      fill="none"
      role="img"
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      data-ba-interactive={interactive ? '' : undefined}
      {...otherProps}
    >
      {title && <title>{name}</title>}
      <mask id={maskID} maskUnits="userSpaceOnUse" x={0} y={0} width={SIZE} height={SIZE}>
        <rect width={SIZE} height={SIZE} rx={square ? undefined : SIZE * 2} fill="#FFFFFF" />
      </mask>
      <g mask={`url(#${maskID})`}>
        <path d="M0 0h90v45H0z" fill={ringColors[0]} />
        <path d="M0 45h90v45H0z" fill={ringColors[1]} />
        <Layer interactive={interactive} origin={center} hover={spin(45)} duration={500}>
          <path d="M83 45a38 38 0 00-76 0h76z" fill={ringColors[2]} />
          <path d="M83 45a38 38 0 01-76 0h76z" fill={ringColors[3]} />
        </Layer>
        <Layer interactive={interactive} origin={center} hover={spin(-90)} duration={500}>
          <path d="M77 45a32 32 0 10-64 0h64z" fill={ringColors[4]} />
          <path d="M77 45a32 32 0 11-64 0h64z" fill={ringColors[5]} />
        </Layer>
        <Layer interactive={interactive} origin={center} hover={spin(135)} duration={500}>
          <path d="M71 45a26 26 0 00-52 0h52z" fill={ringColors[6]} />
          <path d="M71 45a26 26 0 01-52 0h52z" fill={ringColors[7]} />
        </Layer>
        <circle cx={45} cy={45} r={23} fill={ringColors[8]} />
      </g>
    </svg>
  );
};

export default AvatarRing;
