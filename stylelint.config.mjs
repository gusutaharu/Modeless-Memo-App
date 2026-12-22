/** @type {import('stylelint').Config} */
const config = {
  extends: ['stylelint-config-standard-scss', 'stylelint-config-recess-order'],
  ignoreFiles: ['**/node_modules/**', '**/.next/**', '**/coverage/**'],
  rules: {
    'selector-class-pattern': null,
  },
};

export default config;
