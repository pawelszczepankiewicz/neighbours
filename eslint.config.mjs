import withNuxt from './.nuxt/eslint.config.mjs';

export default withNuxt({
  files: ['**/*.js', '**/*.ts', '**/*.tsx', '**/*.vue'],
  rules: {
    'no-console': 'error',
    'vue/html-self-closing': 'off',
  },
});
