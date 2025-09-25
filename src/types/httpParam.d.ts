declare type ResponseData = {
	data: any
	code: number
	message: string
	requestId: string
}

declare interface RequestParam {
	url: string
	method?: string
	query?: any
	param?: any
	config?: any
}
