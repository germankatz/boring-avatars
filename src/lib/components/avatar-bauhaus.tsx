import * as React from 'react';
import { hashCode, getUnit, getRandomColor, getBoolean } from '../utilities';
import { Layer } from './layer';
import type { AvatarProps } from './types';

const ELEMENTS = 4;
const SIZE = 80;

function generateColors(name: string, colors: string[]) {
  const numFromName = hashCode(name);
  const range = colors && colors.length;

  const elementsProperties = Array.from({ length: ELEMENTS }, (_, i) => ({
    color: getRandomColor(numFromName + i, colors, range),
    translateX: getUnit(numFromName * (i + 1), SIZE / 2 - (i + 17), 1),
    translateY: getUnit(numFromName * (i + 1), SIZE / 2 - (i + 17), 2),
    rotate: getUnit(numFromName * (i + 1), 360),
    isSquare: getBoolean(numFromName, 2),
  }));

  return elementsProperties;
}

const AvatarBauhaus = ({
  name,
  colors,
  title,
  square,
  size,
  interactive,
  ...otherProps
}: AvatarProps) => {
  const properties = generateColors(name, colors);
  const maskID = React.useId();
  const pivot = (i: number): [number, number] => [
    SIZE / 2 + properties[i].translateX,
    SIZE / 2 + properties[i].translateY,
  ];
  const direction = getBoolean(hashCode(name), 1) ? 1 : -1;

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
        <rect width={SIZE} height={SIZE} fill={properties[0].color} />
        <Layer interactive={interactive} origin={pivot(1)} hover={`rotate(${direction * 24}deg)`}>
          <rect
            x={(SIZE - 60) / 2}
            y={(SIZE - 20) / 2}
            width={SIZE}
            height={properties[1].isSquare ? SIZE : SIZE / 8}
            fill={properties[1].color}
            transform={
              'translate(' +
              properties[1].translateX +
              ' ' +
              properties[1].translateY +
              ') rotate(' +
              properties[1].rotate +
              ' ' +
              SIZE / 2 +
              ' ' +
              SIZE / 2 +
              ')'
            }
          />
        </Layer>
        <Layer
          interactive={interactive}
          origin={pivot(2)}
          hover={`translate(${-properties[2].translateX}px, ${-properties[2].translateY}px) scale(1.2)`}
        >
          <circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            fill={properties[2].color}
            r={SIZE / 5}
            transform={
              'translate(' + properties[2].translateX + ' ' + properties[2].translateY + ')'
            }
          />
        </Layer>
        <Layer interactive={interactive} origin={pivot(3)} hover={`rotate(${direction * -90}deg)`}>
          <line
            x1={0}
            y1={SIZE / 2}
            x2={SIZE}
            y2={SIZE / 2}
            strokeWidth={2}
            stroke={properties[3].color}
            transform={
              'translate(' +
              properties[3].translateX +
              ' ' +
              properties[3].translateY +
              ') rotate(' +
              properties[3].rotate +
              ' ' +
              SIZE / 2 +
              ' ' +
              SIZE / 2 +
              ')'
            }
          />
        </Layer>
      </g>
    </svg>
  );
};

export default AvatarBauhaus;
