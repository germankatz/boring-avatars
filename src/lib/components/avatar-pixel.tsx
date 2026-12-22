import * as React from 'react';
import { hashCode, getDigit, getRandomColor } from '../utilities';
import { Layer } from './layer';
import type { AvatarProps } from './types';

const ELEMENTS = 64;
const SIZE = 80;
const CELLS = 8;
const CELL = SIZE / CELLS;

// Colours are assigned to the whole first row and then column by column, even columns first.
const COLUMN_ORDER = [0, 4, 1, 5, 2, 6, 3, 7];
const colorIndex = (column: number, row: number) =>
  row === 0 ? COLUMN_ORDER[column] : CELLS + COLUMN_ORDER[column] * (CELLS - 1) + (row - 1);

function generateColors(name: string, colors: string[]) {
  const numFromName = hashCode(name);
  const range = colors && colors.length;

  const colorList = Array.from({ length: ELEMENTS }, (_, i) =>
    getRandomColor(numFromName % (i + 1), colors, range),
  );

  return colorList;
}

const AvatarPixel = ({
  name,
  colors,
  title,
  square,
  size,
  interactive,
  ...otherProps
}: AvatarProps) => {
  const pixelColors = generateColors(name, colors);
  const maskID = React.useId();
  const numFromName = hashCode(name);

  const rows = Array.from({ length: CELLS }, (_, row) => {
    const cells = 1 + (getDigit(numFromName, row) % 2);
    const shift = row % 2 ? cells : -cells;
    // When it can slide, the row wraps around: the cells that come in are the ones that go out.
    const first = interactive ? Math.min(0, -shift) : 0;
    const count = interactive ? CELLS + cells : CELLS;
    const columns = Array.from({ length: count }, (_, i) => first + i);

    return { shift, columns };
  });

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
      <mask
        id={maskID}
        mask-type="alpha"
        maskUnits="userSpaceOnUse"
        x={0}
        y={0}
        width={SIZE}
        height={SIZE}
      >
        <rect width={SIZE} height={SIZE} rx={square ? undefined : SIZE * 2} fill="#FFFFFF" />
      </mask>
      <g mask={`url(#${maskID})`}>
        {rows.map(({ shift, columns }, row) => (
          <Layer
            key={row}
            interactive={interactive}
            hover={`translateX(${shift * CELL}px)`}
            delay={row * 20}
          >
            {columns.map((column) => (
              <rect
                key={column}
                x={column * CELL}
                y={row * CELL}
                width={CELL}
                height={CELL}
                fill={pixelColors[colorIndex((column + CELLS) % CELLS, row)]}
              />
            ))}
          </Layer>
        ))}
      </g>
    </svg>
  );
};

export default AvatarPixel;
