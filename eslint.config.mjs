import withNuxt from './.nuxt/eslint.config.mjs';

export default withNuxt({
  files: ['**/*.js', '**/*.ts', '**/*.tsx', '**/*.vue'],
  ignores: ['**/functions/**', '**/functions/'],
  rules: {
    'no-console': 'warn',
    'vue/html-self-closing': 'off',
  },
});
