<template>
	<el-container class="layout-root">
		<el-aside :width="isCollapse ? '64px' : '200px'" class="layout-aside">
			<div class="logo" @click="goHome">
				<img src="/vite.svg" alt="logo" />
				<span v-show="!isCollapse">API Platform</span>
			</div>
			<el-menu class="layout-menu" :default-active="activeMenu" router :collapse="isCollapse">
				<el-menu-item index="/home">
					<el-icon><House /></el-icon>
					<span>首页</span>
				</el-menu-item>
				<el-menu-item index="/project">
					<el-icon><Menu /></el-icon>
					<span>项目</span>
				</el-menu-item>
			</el-menu>
		</el-aside>

		<el-container>
			<el-header class="layout-header">
				<div class="left">
					<el-button link @click="toggleCollapse">
						<el-icon size="18">
							<component :is="isCollapse ? Expand : Fold" />
						</el-icon>
					</el-button>
					<span class="title">基础布局</span>
				</div>
				<div class="right">
					<el-space alignment="center" :size="16">
						<el-tag type="primary" effect="plain">v{{ appVersion }}</el-tag>
					</el-space>
				</div>
			</el-header>

			<el-main class="layout-main">
				<router-view v-slot="{ Component }">
					<component :is="Component" />
				</router-view>
			</el-main>
		</el-container>
	</el-container>
</template>

<script lang="ts" setup>
import { Expand, Fold, House, Menu } from '@element-plus/icons-vue'

const isCollapse = ref(false)
const toggleCollapse = () => (isCollapse.value = !isCollapse.value)

const route = useRoute()
const router = useRouter()

const activeMenu = ref('/' + (route.path.split('/')[1] || ''))
watch(
	() => route.path,
	(p) => {
		activeMenu.value = '/' + (p.split('/')[1] || '')
	},
	{ immediate: true }
)

const goHome = () => router.push('/home')

// 展示版本信息（从 package.json 注入或兜底）
// Vite 默认不可直读 package.json，这里简单兜底一个环境变量/常量
const appVersion = (import.meta as ImportMeta).env?.VITE_APP_VERSION ?? '0.0.0'
</script>

<style lang="scss" scoped>
.layout-root {
	height: 100vh;
	width: 100vw;
}

.layout-aside {
	border-right: 1px solid var(--el-border-color);
	display: flex;
	flex-direction: column;
	.logo {
		height: 56px;
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 0 12px;
		cursor: pointer;
		img {
			width: 24px;
			height: 24px;
		}
		span {
			font-weight: 600;
		}
	}
	.layout-menu {
		border-right: none;
		flex: 1;
	}
}

.layout-header {
	display: flex;
	align-items: center;
	justify-content: space-between;
	height: 56px;
	border-bottom: 1px solid var(--el-border-color);
	.left {
		display: flex;
		align-items: center;
		gap: 8px;
		.title {
			font-weight: 600;
		}
	}
}

.layout-main {
	background-color: var(--el-fill-color-light);
	padding: 16px;
}
</style>
