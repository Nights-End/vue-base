/*
 * @Date: 2023-08-22 10:50:43
 * @LastEditors: limingxu 736338483@qq.com
 * @LastEditTime: 2024-05-07 14:53:19
 * @FilePath: \dinggc-research\src\utils\common\axios-ts\index.ts
 */
// 引入axios以及一些类型
import axios, { AxiosError, AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios'

export interface Interceptor {
	requestInterceptor: (res: AxiosRequestConfig) => AxiosRequestConfig
	requestInterceptorErr?: (res: AxiosError) => unknown
	responseInterceptor: (res: AxiosResponse) => unknown
	responseInterceptorErr?: (error: AxiosError) => unknown
}

export interface ApiType {
	cfg: AxiosRequestConfig
	interceptor: Interceptor
}

export default class AxiosService {
	private instance: AxiosInstance

	private config: AxiosRequestConfig

	private interceptor: Interceptor

	constructor(option: ApiType) {
		this.config = option.cfg

		this.interceptor = option.interceptor
		// 配置全局参数
		this.instance = axios.create(this.config)
		// 配置请求拦截器
		this.instance.interceptors.request.use(
			this.interceptor.requestInterceptor,
			this.interceptor?.requestInterceptorErr
		)
		// 配置响应拦截器
		this.instance.interceptors.response.use(
			this.interceptor.responseInterceptor,
			this.interceptor?.responseInterceptorErr
		)
	}

	// 提供给外部的请求方法
	request = <T>(config: AxiosRequestConfig): Promise<AxiosResponse<T, unknown>> => {
		return this.instance.request<T>(config)
	}
}
