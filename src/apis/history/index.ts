import MouldApi from '../mould'

const api = import.meta.env.VITE_PROXY
class HistoryApi extends MouldApi {
	url = {
		getAppList: `${api}/app/open/ot/platform/aigc/app/list`
	}

	getAppList(param: unknown) {
		return this.httpAction({
			url: this.url.getAppList,
			method: 'post',
			param
		})
	}
}

export default new HistoryApi()
