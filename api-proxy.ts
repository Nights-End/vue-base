/*
 * @Date: 2023-12-26 10:54:35
 * @LastEditors: limingxu 736338483@qq.com
 * @LastEditTime: 2024-08-12 17:12:10
 * @FilePath: \dinggc-vip\api-proxy.ts
 */

export default function getProxy(env: Record<string, string>) {
	return {
		[env.VITE_PROXY]: {
			target: 'https://xxx',
			changeOrigin: true,
			rewrite: (path: string) => path.replace(`/apixxx`, '/')
		}
	}
}
