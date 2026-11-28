import extractorSvelte from '@unocss/extractor-svelte'
import presetUno from '@unocss/preset-uno'

const scope = ':where(.keyboard-analyzer-root)'

// Obsidian shares a document with other plugins. Keep both utility rules and
// the separately generated preflight variables inside the Analyzer's UI.
export default {
  presets: [presetUno({ important: scope })],
  extractors: [extractorSvelte()],
  theme: {
    preflightRoot: [
      `${scope}, ${scope} *, ${scope}::before, ${scope} *::before, ${scope}::after, ${scope} *::after`,
      `${scope}::backdrop, ${scope} *::backdrop`,
    ],
  },
} as const
