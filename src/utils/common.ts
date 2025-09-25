export function formatTimestamp(
	timestamp: number | string,
	format = 'yyyy-MM-dd HH:mm:ss'
): string {
	if (!timestamp) return ''
	const date = new Date(Number(timestamp))
	const pad = (n: number) => n.toString().padStart(2, '0')
	return format
		.replace('yyyy', date.getFullYear().toString())
		.replace('MM', pad(date.getMonth() + 1))
		.replace('dd', pad(date.getDate()))
		.replace('HH', pad(date.getHours()))
		.replace('mm', pad(date.getMinutes()))
		.replace('ss', pad(date.getSeconds()))
}
