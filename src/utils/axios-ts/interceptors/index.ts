/*
 * @Date: 2023-08-22 11:41:28
 * @LastEditors: 李明旭 736338483@qq.com
 * @LastEditTime: 2023-08-25 11:44:26
 * @FilePath: \dinggc-vip\src\utils\common\axios-ts\interceptors\index.ts
 */
import requestInterceptor from './requestInterceptor'
import requestInterceptorErr from './requestInterceptorErr'
import responseInterceptor from './responseInterceptor'
import responseInterceptorErr from './responseInterceptorErr'

export { requestInterceptor, requestInterceptorErr, responseInterceptor, responseInterceptorErr }
