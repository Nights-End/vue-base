/*
 * 通用请求框架（TypeScript 版）
 */
import { AxiosResponse } from 'axios'

import Api, { ApiType } from '@/utils/axios-ts'
import { setHeader } from '@/utils/axios-ts/plugins/header'

const option: ApiType = {
	cfg: {
		withCredentials: true,
		// baseURL: 'API ADDRESS',
		headers: {
			'Content-Type': 'application/json; charset=UTF-8'
		},
		timeout: 30000
	},
	interceptor: {
		requestInterceptor: (config) => {
			setHeader(config.headers, {
				Authorization: 'Bearer '
			})
			return config
		},
		requestInterceptorErr: (error) => Promise.reject(error),
		responseInterceptor: (response: AxiosResponse<ResponseData>) => response,
		responseInterceptorErr: (error) => Promise.reject(error)
	}
}

export default new Api(option)
