import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt(
  {
    ignores: ['js/**', 'mock/**', 'assets/**', 'tests/*.cjs', '*.html'],
  },
  {
    rules: {
      'vue/multi-word-component-names': 'off',
    },
  },
)
