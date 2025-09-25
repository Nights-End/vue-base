import type { Router } from 'vue-router'

function openExternalUrl(url: string) {
	window.open(url, '_blank', 'noopener')
}

const openRouterLink = (routeName: string, router: Router) => {
	// 使用 Vue Router 打开新路由
	const route = router.resolve({ name: routeName })
	window.open(route.href, '_blank')
}

export { openExternalUrl, openRouterLink }
