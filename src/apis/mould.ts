/*
 * @Author: nameLc 18340837385@163.com
 * @Date: 2022-12-15 13:53:34
 * @LastEditors: limingxu 736338483@qq.com
 * @LastEditTime: 2024-05-15 15:40:44
 * @FilePath: \dinggc-vip\src\api\mould.ts
 */
import { AxiosRequestConfig } from 'axios'

import ApiInstance from '@/utils/request'

class MouldApi {
	async httpAction({ url, method = 'post', param, query, config }: RequestParam & { url: string }) {
		try {
			const reqConfig: AxiosRequestConfig = {
				url,
				method: method.toLowerCase(),
				...(config || {})
			}
			if (method.toLowerCase() === 'get') {
				reqConfig.params = param
			} else {
				reqConfig.params = query || {}
				reqConfig.data = param || {}
			}
			const res = await ApiInstance.request<ResponseData>(reqConfig)
			return res.data
		} catch (error) {
			console.error('error', error)
			return {
				code: 500,
				message: '请求失败',
				data: null
			}
		}
	}
}

export default MouldApi
