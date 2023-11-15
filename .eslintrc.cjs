module.exports = {
  env: { browser: true, es2020: true },
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:react-hooks/recommended',
    'plugin:import/errors',
    'plugin:import/warnings'
  ],
  parser: '@typescript-eslint/parser',
  parserOptions: { ecmaVersion: 'latest', sourceType: 'module' },
  plugins: [
    'prettierx',
    '@typescript-eslint/eslint-plugin',
    'react-refresh',
    'import'
  ],
  rules: {
    'react/display-name': ['off'],
    'newline-after-var': ['error', 'always'],
    'newline-before-return': ['error'],
    'react/jsx-curly-brace-presence': ['error', { props: 'always', children: 'never' }],
    'react/jsx-handler-names': ['off'],
    'react/prop-types': ['off'],
    // Replace eslint rule with typescript one
    'no-unused-vars': 'off',
    '@typescript-eslint/no-unused-vars': [
      'error',
      {
        ignoreRestSiblings: true
      }
    ],
    // Use TypeScript semi instead of eslint's built-in one
    semi: 'off',
    '@typescript-eslint/semi': ['error', 'always'],
    // Allow use before definition (used extensively by various styled-components)
    'no-use-before-define': 'off',
    '@typescript-eslint/no-use-before-define': ['off'],
    // Allow legacy const foo = require('bar') syntax
    '@typescript-eslint/no-var-requires': ['off'],
    // Remove braces if they can be omitted
    'arrow-body-style': ['error', 'as-needed'],
    // Sort imports
    'import/order': [
      'error',
      {
        groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
        pathGroups: [
          {
            pattern: 'react',
            group: 'builtin'
          },
          {
            pattern: '@konsus/**',
            group: 'internal'
          }
        ],
        pathGroupsExcludedImportTypes: ['builtin']
      }
    ],
    'no-console': [
      'error',
      {
        allow: ['warn', 'error']
      }
    ],
    curly: ['warn', 'all']
  }
}
