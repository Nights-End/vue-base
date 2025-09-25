export const setHeader = (
	targetObj: Record<string, string>,
	headerParams: Record<string, string>
) => {
	for (const key in headerParams) {
		if (Object.prototype.hasOwnProperty.call(headerParams, key)) {
			if (targetObj) {
				targetObj[key] = headerParams[key]
			}
		}
	}
}
