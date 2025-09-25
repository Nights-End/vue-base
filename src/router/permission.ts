import NProgress from 'nprogress'
import { Router } from 'vue-router'

import { allowlist } from './auth-list'

NProgress.configure({
	showSpinner: false
})

export function createRouterGuards(router: Router) {
	router.beforeEach(async (to, from, next) => {
		NProgress.start()

		// document.title = `${to.meta.title || ''} - ${systemTitle}`

		if (allowlist.find((name) => to.name === name)) {
			next()
			return
		}

		next()
	})

	router.afterEach(() => {
		NProgress.done()
	})
}
