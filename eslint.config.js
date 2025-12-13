import js from '@eslint/js';
import prettier from 'eslint-plugin-prettier';
import eslintConfigPrettier from 'eslint-config-prettier';

export default [
    js.configs.recommended,
    eslintConfigPrettier,
    {
        files: ['src/**/*.js'],
        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',
            globals: {
                // Browser globals
                window: 'readonly',
                document: 'readonly',
                console: 'readonly',
                localStorage: 'readonly',
                sessionStorage: 'readonly',
                navigator: 'readonly',
                location: 'readonly',
                Audio: 'readonly',
                Image: 'readonly',
                HTMLElement: 'readonly',
                Event: 'readonly',
                KeyboardEvent: 'readonly',
                MouseEvent: 'readonly',
                setTimeout: 'readonly',
                setInterval: 'readonly',
                clearTimeout: 'readonly',
                clearInterval: 'readonly',
                requestAnimationFrame: 'readonly',
                cancelAnimationFrame: 'readonly',
                fetch: 'readonly',
                alert: 'readonly',
                getComputedStyle: 'readonly',
                customElements: 'readonly',
                FileReader: 'readonly',
                performance: 'readonly',
                DOMMatrix: 'readonly',
                // Project-specific globals
                Phaser: 'readonly',
            },
        },
        plugins: {
            prettier: prettier,
        },
        rules: {
            'no-unused-vars': 'warn',
            'no-console': 'warn',
            'prettier/prettier': 'error',
        },
    },
    {
        ignores: ['node_modules/', 'docs/', 'src/assets/**'],
    },
];
