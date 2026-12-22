import * as React from 'react';

const STYLE_ID = 'boring-avatars-motion';

// Only transitions, so leaving halfway through eases back from wherever the layer is.
// Touch devices and people who ask for reduced motion get the static avatar.
const CSS = `
@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  [data-ba-interactive] [data-ba-layer] {
    transition: transform var(--ba-duration) cubic-bezier(0.22, 1, 0.36, 1) var(--ba-delay);
  }
  [data-ba-interactive]:hover [data-ba-layer] {
    transform: var(--ba-hover);
  }
}
`;

export const useMotionStyles = (interactive: boolean) => {
  React.useInsertionEffect(() => {
    if (!interactive || document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = CSS;
    document.head.appendChild(style);
  }, [interactive]);
};
