import * as React from 'react';
import { hashCode, getUnit, getBoolean, getRandomColor, getContrast } from '../utilities';
import { followPointer } from '../gaze';
import { Layer } from './layer';
import type { AvatarProps } from './types';

const SIZE = 36;

// On hover the head moves this much towards the centre, and the face goes a bit further on its own.
const HEAD_CENTERING = 0.55;
const FACE_CENTERING = 0.35;
// From there both lean towards the pointer, in viewBox units. The difference between them reads as
// the head turning. Leaning the face any further makes the eyes slide off the body for some names.
const HEAD_LEAN = 3;
const FACE_LEAN = 2;

// A turned face looks a bit narrower along the axis it turns on.
const turned = (axis: 'x' | 'y') =>
  `calc(1.08 - 0.1 * max(var(--ba-${axis}, 0), -1 * var(--ba-${axis}, 0)))`;
function generateData(name: string, colors: string[]) {
  const numFromName = hashCode(name);
  const range = colors && colors.length;
  const wrapperColor = getRandomColor(numFromName, colors, range);
  const preTranslateX = getUnit(numFromName, 10, 1);
  const wrapperTranslateX = preTranslateX < 5 ? preTranslateX + SIZE / 9 : preTranslateX;
  const preTranslateY = getUnit(numFromName, 10, 2);
  const wrapperTranslateY = preTranslateY < 5 ? preTranslateY + SIZE / 9 : preTranslateY;

  const data = {
    wrapperColor: wrapperColor,
    faceColor: getContrast(wrapperColor),
    backgroundColor: getRandomColor(numFromName + 13, colors, range),
    wrapperTranslateX: wrapperTranslateX,
    wrapperTranslateY: wrapperTranslateY,
    wrapperRotate: getUnit(numFromName, 360),
    wrapperScale: 1 + getUnit(numFromName, SIZE / 12) / 10,
    isMouthOpen: getBoolean(numFromName, 2),
    isCircle: getBoolean(numFromName, 1),
    eyeSpread: getUnit(numFromName, 5),
    mouthSpread: getUnit(numFromName, 3),
    faceRotate: getUnit(numFromName, 10, 3),
    faceTranslateX:
      wrapperTranslateX > SIZE / 6 ? wrapperTranslateX / 2 : getUnit(numFromName, 8, 1),
    faceTranslateY:
      wrapperTranslateY > SIZE / 6 ? wrapperTranslateY / 2 : getUnit(numFromName, 7, 2),
  };

  return data;
}

const AvatarBeam = ({
  name,
  colors,
  title,
  square,
  size,
  interactive,
  ...otherProps
}: AvatarProps) => {
  const data = generateData(name, colors);
  const maskID = React.useId();
  const faceCenter: [number, number] = [
    SIZE / 2 + data.faceTranslateX,
    SIZE / 2 + data.faceTranslateY,
  ];
  const look = (centering: number, lean: number) => {
    const move = (offset: number, axis: 'x' | 'y') =>
      `calc(${-offset * centering}px + var(--ba-${axis}, 0) * ${lean}px)`;
    return `translate(${move(data.faceTranslateX, 'x')}, ${move(data.faceTranslateY, 'y')})`;
  };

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
      {...(interactive && followPointer(otherProps))}
    >
      {title && <title>{name}</title>}
      <mask id={maskID} maskUnits="userSpaceOnUse" x={0} y={0} width={SIZE} height={SIZE}>
        <rect width={SIZE} height={SIZE} rx={square ? undefined : SIZE * 2} fill="#FFFFFF" />
      </mask>
      <g mask={`url(#${maskID})`}>
        <rect width={SIZE} height={SIZE} fill={data.backgroundColor} />
        <Layer
          interactive={interactive}
          origin={faceCenter}
          hover={`${look(HEAD_CENTERING, HEAD_LEAN)} rotate(${-data.faceRotate}deg)`}
          duration={450}
        >
          <rect
            x="0"
            y="0"
            width={SIZE}
            height={SIZE}
            transform={
              'translate(' +
              data.wrapperTranslateX +
              ' ' +
              data.wrapperTranslateY +
              ') rotate(' +
              data.wrapperRotate +
              ' ' +
              SIZE / 2 +
              ' ' +
              SIZE / 2 +
              ') scale(' +
              data.wrapperScale +
              ')'
            }
            fill={data.wrapperColor}
            rx={data.isCircle ? SIZE : SIZE / 6}
          />
          <Layer
            interactive={interactive}
            origin={faceCenter}
            hover={`${look(FACE_CENTERING, FACE_LEAN)} scale(${turned('x')}, ${turned('y')})`}
            duration={450}
          >
            <g
              transform={
                'translate(' +
                data.faceTranslateX +
                ' ' +
                data.faceTranslateY +
                ') rotate(' +
                data.faceRotate +
                ' ' +
                SIZE / 2 +
                ' ' +
                SIZE / 2 +
                ')'
              }
            >
              {data.isMouthOpen ? (
                <path
                  d={'M15 ' + (19 + data.mouthSpread) + 'c2 1 4 1 6 0'}
                  stroke={data.faceColor}
                  fill="none"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d={'M13,' + (19 + data.mouthSpread) + ' a1,0.75 0 0,0 10,0'}
                  fill={data.faceColor}
                />
              )}
              <rect
                x={14 - data.eyeSpread}
                y={14}
                width={1.5}
                height={2}
                rx={1}
                stroke="none"
                fill={data.faceColor}
              />
              <rect
                x={20 + data.eyeSpread}
                y={14}
                width={1.5}
                height={2}
                rx={1}
                stroke="none"
                fill={data.faceColor}
              />
            </g>
          </Layer>
        </Layer>
      </g>
    </svg>
  );
};

export default AvatarBeam;
