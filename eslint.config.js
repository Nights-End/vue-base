// ESLint Flat Config for Vite + Vue 3 + TypeScript
// Docs: https://eslint.org/docs/latest/use/configure/configuration-files-new
import pluginVue from 'eslint-plugin-vue'
import globals from 'globals'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import js from '@eslint/js'
import tsPlugin from '@typescript-eslint/eslint-plugin'
import tsParser from '@typescript-eslint/parser'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export default [
	// 忽略文件/目录
	{
		ignores: [
			'dist',
			'node_modules',
			'public',
			'tsconfig*.json',
			'**/*.d.ts',
			'auto-imports.d.ts',
			'components.d.ts',
			'src/assets/**'
		]
	},

	// Base JS recommended
	js.configs.recommended,

	// TypeScript for .ts/.tsx files
	{
		files: ['**/*.{ts,tsx}'],
		languageOptions: {
			parser: tsParser,
			ecmaVersion: 2023,
			sourceType: 'module',
			globals: {
				...globals.browser,
				...globals.node,
				...globals.es2023
			},
			parserOptions: {
				// Enable type-aware rules without requiring an explicit tsconfig path
				// See: https://typescript-eslint.io/getting-started/typed-linting#project-service
				projectService: true,
				tsconfigRootDir: __dirname,
				extraFileExtensions: ['.vue']
			}
		},
		plugins: {
			'@typescript-eslint': tsPlugin
		},
		rules: {
			// Start from TypeScript recommended rules
			...tsPlugin.configs.recommended.rules,

			// Prefer the TS versions of core rules
			'no-unused-vars': 'off',
			'@typescript-eslint/no-unused-vars': [
				'warn',
				{ argsIgnorePattern: '^_', varsIgnorePattern: '^_' }
			],
			'no-undef': 'off',
			// Relax strictness to match current codebase
			'@typescript-eslint/no-explicit-any': 'warn'
		}
	},

	// Vue SFC recommended presets
	// This adds vue-eslint-parser and Vue-specific rules for *.vue
	...pluginVue.configs['flat/recommended'],

	// Enhance Vue SFCs with TypeScript rules for <script lang="ts">
	{
		files: ['**/*.vue'],
		// Keep parser from Vue config; just add TS parser for <script> blocks
		languageOptions: {
			ecmaVersion: 2023,
			sourceType: 'module',
			globals: {
				...globals.browser
			},
			parserOptions: {
				parser: tsParser
			}
		},
		plugins: {
			'@typescript-eslint': tsPlugin
		},
		rules: {
			// Apply a subset of TS recommended rules inside SFC scripts
			...tsPlugin.configs.recommended.rules,

			// Common Vue 3 conventions
			'vue/multi-word-component-names': 'off',
			// Formatting rules tuned to current code style
			'vue/html-indent': ['warn', 'tab', { baseIndent: 1, attribute: 1, switchCase: 1 }],
			'vue/max-attributes-per-line': 'off',
			'vue/html-self-closing': [
				'warn',
				{
					html: { void: 'any', normal: 'always', component: 'always' },
					svg: 'always',
					math: 'always'
				}
			],
			'vue/singleline-html-element-content-newline': 'off',

			// Prefer TS variants and avoid duplicates
			'no-unused-vars': 'off',
			'@typescript-eslint/no-unused-vars': [
				'warn',
				{ argsIgnorePattern: '^_', varsIgnorePattern: '^_' }
			],
			'no-undef': 'off',
			'@typescript-eslint/no-explicit-any': 'warn'
		}
	},
	// Project-wide light rules
	{
		rules: {
			'no-console': ['warn', { allow: ['warn', 'error'] }],
			'no-debugger': 'warn'
		}
	}
]
