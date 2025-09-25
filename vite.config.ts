import { Drop } from 'esbuild'
import path, { dirname } from 'path'
import process from 'process'
import AutoImport from 'unplugin-auto-import/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import Components from 'unplugin-vue-components/vite'
import { fileURLToPath } from 'url'
import { ConfigEnv, defineConfig, loadEnv } from 'vite'
import viteCompression from 'vite-plugin-compression'

import vue from '@vitejs/plugin-vue'

import apiProxy from './api-proxy'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

// https://vite.dev/config/
export default defineConfig((mode: ConfigEnv) => {
	const envMode = mode.mode
	const env = loadEnv(envMode, process.cwd())
	return {
		build: {
			rollupOptions: {
				output: {
					chunkFileNames: 'assets/js/[name]-[hash].js',
					entryFileNames: 'static/js/[name]-[hash].js',
					assetFileNames: 'static/[ext]/[name]-[hash].[ext]'
				}
			}
		},
		css: {
			preprocessorOptions: {
				scss: {
					additionalData: `@use "@/styles/element-variables.scss" as *;`
				}
			}
		},
		esbuild: {
			drop: envMode === 'production' ? (['console', 'debugger'] as Drop[]) : []
		},
		plugins: [
			vue(),
			viteCompression(),
			AutoImport({
				// 自动导入的库
				imports: [
					'vue',
					'vue-router',
					'pinia',
					{
						axios: [
							// 只导入 axios 的默认导出
							['default', 'axios']
						]
					},
					{
						from: 'vue-router',
						imports: ['Router', 'RouteRecordRaw'],
						type: true
					}
				],
				// 自动导入自定义目录
				dirs: ['src/utils', 'src/stores'],
				dts: './auto-imports.d.ts',
				// 可选：ESLint 支持
				eslintrc: {
					enabled: true
				},
				resolvers: [ElementPlusResolver({})]
			}),
			Components({
				directoryAsNamespace: true,
				collapseSamePrefixes: true,
				resolvers: [
					ElementPlusResolver({
						importStyle: 'sass'
					})
				],
				// 生成组件类型声明文件到 src/types
				dts: './components.d.ts'
			})
		],
		resolve: {
			alias: {
				'@': path.resolve(__dirname, 'src')
			}
		},
		server: {
			host: '0.0.0.0',
			port: parseInt(env.VITE_PORT),
			hmr: true,
			proxy: {
				...apiProxy(env)
			}
		}
	}
})
