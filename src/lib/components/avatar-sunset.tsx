import * as React from 'react';
import { hashCode, getBoolean, getRandomColor } from '../utilities';
import { Layer } from './layer';
import type { AvatarProps } from './types';

const ELEMENTS = 4;
const SIZE = 80;

function generateColors(name: string, colors: string[]) {
  const numFromName = hashCode(name);
  const range = colors && colors.length;

  const colorsList = Array.from({ length: ELEMENTS }, (_, i) =>
    getRandomColor(numFromName + i, colors, range),
  );

  return colorsList;
}

const AvatarSunset = ({
  name,
  colors,
  title,
  square,
  size,
  interactive,
  ...otherProps
}: AvatarProps) => {
  const sunsetColors = generateColors(name, colors);
  const nameWithoutSpace = name.replace(/\s/g, '');
  const maskID = React.useId();
  // Both halves scale from their outer edge by opposite amounts, so they always meet at the horizon.
  const horizonShift = getBoolean(hashCode(name), 1) ? 0.35 : -0.35;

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
        <Layer interactive={interactive} hover={`scaleY(${1 + horizonShift})`} duration={500}>
          {/* Runs slightly under the lower half, so no gap shows at the horizon while it moves. */}
          <path
            fill={'url(#gradient_paint0_linear_' + nameWithoutSpace + ')'}
            d={interactive ? 'M0 0h80v44H0z' : 'M0 0h80v40H0z'}
          />
        </Layer>
        <Layer
          interactive={interactive}
          origin={[0, SIZE]}
          hover={`scaleY(${1 - horizonShift})`}
          duration={500}
        >
          <path fill={'url(#gradient_paint1_linear_' + nameWithoutSpace + ')'} d="M0 40h80v40H0z" />
        </Layer>
      </g>
      <defs>
        <linearGradient
          id={'gradient_paint0_linear_' + nameWithoutSpace}
          x1={SIZE / 2}
          y1={0}
          x2={SIZE / 2}
          y2={SIZE / 2}
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor={sunsetColors[0]} />
          <stop offset={1} stopColor={sunsetColors[1]} />
        </linearGradient>
        <linearGradient
          id={'gradient_paint1_linear_' + nameWithoutSpace}
          x1={SIZE / 2}
          y1={SIZE / 2}
          x2={SIZE / 2}
          y2={SIZE}
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor={sunsetColors[2]} />
          <stop offset={1} stopColor={sunsetColors[3]} />
        </linearGradient>
      </defs>
    </svg>
  );
};

export default AvatarSunset;
