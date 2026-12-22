import * as React from 'react';

type LayerProps = {
  interactive?: boolean;
  /** Transform applied while the avatar is hovered, on top of the resting artwork. */
  hover: string;
  /** Pivot, in viewBox units. */
  origin?: [x: number, y: number];
  duration?: number;
  delay?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
};

/**
 * Wraps part of an avatar so it can move on hover. The wrapper has no transform at rest, so the
 * avatar looks exactly like the static one until someone points at it.
 */
export const Layer = ({
  interactive,
  hover,
  origin = [0, 0],
  duration = 400,
  delay = 0,
  style,
  children,
}: LayerProps) => {
  if (!interactive) return children;

  return (
    <g
      data-ba-layer=""
      style={
        {
          ...style,
          transformOrigin: `${origin[0]}px ${origin[1]}px`,
          '--ba-hover': hover,
          '--ba-duration': `${duration}ms`,
          '--ba-delay': `${delay}ms`,
        } as React.CSSProperties
      }
    >
      {children}
    </g>
  );
};
