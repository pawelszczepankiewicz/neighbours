import withNuxt from './.nuxt/eslint.config.mjs';

export default withNuxt(
  {
    files: ['**/*.js', '**/*.ts', '**/*.tsx', '**/*.vue'],
    ignores: [
      '**/functions/**/*.js',
      '**/functions/**/*.ts',
      '**/functions/lib/index.js',
      'functions/**',
    ],
    rules: {
      'no-console': 'warn',
      'vue/html-self-closing': 'off',
      'vue/no-v-html': 'off',
    },
  },
  {
    files: ['functions/lib/index.js'],
    rules: {
      'no-unused-vars': 'off',
    },
  }
);
