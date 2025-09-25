import { RouteRecordRaw } from 'vue-router'

const LayoutView = () => import('@/layouts/LayoutView.vue')

const childrenRoutes: Array<RouteRecordRaw> = [
	{
		path: 'home',
		component: LayoutView,
		children: [
			{
				path: '',
				name: 'Home',
				component: () => import('@/views/Home.vue')
			}
		]
	},
	{
		path: 'project',
		component: LayoutView,
		children: [
			{
				path: '',
				name: 'ProjectList',
				component: () => import('@/views/project/ProjectList.vue')
			},
			{
				path: 'detail/:id',
				name: 'ProjectDetail',
				component: () => import('@/views/project/ProjectDetail.vue')
			}
		]
	}
]

export default childrenRoutes
