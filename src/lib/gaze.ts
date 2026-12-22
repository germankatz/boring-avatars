import type { AvatarProps } from './components/types';

// The avatar is split in a 9x9 grid and only hears about the pointer when it enters another cell.
// The CSS transition smooths the way from one cell to the next.
const CELLS = 9;
const MIDDLE = (CELLS - 1) / 2;

const cellAt = (position: number, start: number, length: number) => {
  const cell = Math.floor(((position - start) / length) * CELLS);
  return (Math.max(0, Math.min(CELLS - 1, cell)) - MIDDLE) / MIDDLE;
};

/**
 * While hovered, keeps `--ba-x` and `--ba-y` on the svg pointing at the cell the pointer is in,
 * from -1 (left, top) to 1 (right, bottom), for the layers to use in their hover transform.
 */
export const followPointer = ({
  onPointerMove,
  onPointerLeave,
}: Partial<AvatarProps>): Pick<AvatarProps, 'onPointerMove' | 'onPointerLeave'> => ({
  onPointerMove: (event) => {
    const { style } = event.currentTarget;
    const box = event.currentTarget.getBoundingClientRect();
    const x = `${cellAt(event.clientX, box.left, box.width)}`;
    const y = `${cellAt(event.clientY, box.top, box.height)}`;
    if (style.getPropertyValue('--ba-x') !== x) style.setProperty('--ba-x', x);
    if (style.getPropertyValue('--ba-y') !== y) style.setProperty('--ba-y', y);
    onPointerMove?.(event);
  },
  onPointerLeave: (event) => {
    event.currentTarget.style.removeProperty('--ba-x');
    event.currentTarget.style.removeProperty('--ba-y');
    onPointerLeave?.(event);
  },
});
