// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://yanpes.github.io',
  markdown: {
    shikiConfig: {
      theme: 'tokyo-night',
      transformers: [{
        name: 'readable-tokyo-night',
        tokens(lines) {
          // Lift colors that fall below WCAG AA (4.5:1) on the code block surface.
          const lift = {
            '#51597d': '#9aa5ce', // comments
            '#5a638c': '#9aa5ce',
            '#646e9c': '#9aa5ce',
            '#9d7cd8': '#bb9af7', // keywords: 4.0:1 -> 6.4:1
          };
          for (const line of lines) {
            for (const token of line) {
              const color = token.color?.toLowerCase();
              if (color && lift[color]) {
                token.color = lift[color];
              }
            }
          }
        },
      }],
    },
  },
});
