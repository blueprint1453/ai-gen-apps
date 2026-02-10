module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:react-hooks/recommended',
  ],
  ignorePatterns: ['dist', '.eslintrc.cjs'],
  parser: '@typescript-eslint/parser',
  plugins: ['react-refresh'],
  rules: {
    'react-refresh/only-export-components': [
      'warn',
      { allowConstantExport: true },
    ],
    // 强制使用 const/let，禁止 var
    'no-var': 'error',
    'prefer-const': 'error',
    
    // 强制使用分号
    'semi': ['error', 'always'],
    
    // 强制使用单引号
    'quotes': ['error', 'single', { avoidEscape: true }],
    
    // 强制使用 === 和 !==
    'eqeqeq': ['error', 'always'],
    
    // 禁止未使用的变量
    '@typescript-eslint/no-unused-vars': ['error', { 
      argsIgnorePattern: '^_',
      varsIgnorePattern: '^_' 
    }],
    
    // 强制命名规范
    '@typescript-eslint/naming-convention': [
      'error',
      {
        selector: 'variable',
        format: ['camelCase', 'UPPER_CASE', 'PascalCase'],
      },
      {
        selector: 'function',
        format: ['camelCase', 'PascalCase'],
      },
      {
        selector: 'typeLike',
        format: ['PascalCase'],
      },
    ],
    
    // 强制类型断言使用 as
    '@typescript-eslint/consistent-type-assertions': [
      'error',
      { assertionStyle: 'as' },
    ],
    
    // 优先使用 interface
    '@typescript-eslint/consistent-type-definitions': ['error', 'interface'],
    
    // 禁止使用 namespace
    '@typescript-eslint/no-namespace': 'error',
    
    // 禁止使用 require
    '@typescript-eslint/no-require-imports': 'error',
  },
};
