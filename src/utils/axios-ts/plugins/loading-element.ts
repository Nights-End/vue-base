/*
 * @Date: 2023-08-24 09:07:19
 * @LastEditors: limingxu 736338483@qq.com
 * @LastEditTime: 2024-06-17 16:20:26
 * @FilePath: \dinggc-vip\src\utils\common\axios-ts\plugins\loading-element.ts
 */
import { ElLoading, LoadingInstance } from 'element-plus'

const options = {
	lock: true,
	text: '拼命加载中',
	customClass: 'admin-loading',
	background: 'rgba(0, 0, 0, 0)'
}

export default class Loading {
	loadingInstance: LoadingInstance | null = null
	loadCount: number = 0
	noLoadUrls: string[] = []

	constructor(urlList: string[]) {
		this.setNoLoadUrls(urlList)
	}

	setNoLoadUrls = (urlList: string[]) => {
		urlList.forEach((url) => {
			this.noLoadUrls.push(url)
		})
	}

	addLoading = (requestUrl: string) => {
		if (!requestUrl) return

		let isNoLoad = false
		this.noLoadUrls.forEach((url: string) => {
			if (requestUrl.includes(url)) {
				isNoLoad = requestUrl.includes(url)
			}
		})

		if (!isNoLoad) {
			this.loadCount++
			if (this.loadCount === 1) {
				this.loadingInstance = ElLoading.service(options)
			}
		}
	}

	removeLoading = () => {
		this.loadCount--
		if (this.loadCount <= 0) {
			if (this.loadingInstance) this.loadingInstance.close()
			this.loadCount = 0
		}
	}
}
