import { RouteRecordRaw, createRouter, createWebHistory } from 'vue-router'

import childrenRoutes from './childRoutes'

const routes: Array<RouteRecordRaw> = [
	{
		path: '/',
		name: 'Root',
		redirect: '/home'
	},
	{
		path: '',
		children: [...childrenRoutes]
	},
	{
		path: '/:pathMatch(.*)',
		name: '404',
		component: () => import('@/views/error-page/404.vue')
	}
]

const router = createRouter({
	history: createWebHistory(),
	routes
})

export default router
