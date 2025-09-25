import { ElMessage } from 'element-plus'

let messageInstance: ReturnType<typeof ElMessage> | null = null
type MessageOptions = string | { message: string; [key: string]: unknown }

const showMessage: { [key: string]: (options: MessageOptions) => void } = {}
const resetMessage = (options: MessageOptions) => {
	if (messageInstance) {
		messageInstance.close()
	}
	messageInstance = ElMessage(options)
}
const arr = ['error', 'success', 'info', 'warning']
arr.forEach((type) => {
	showMessage[type] = (options: MessageOptions) => {
		if (typeof options === 'string') {
			options = {
				message: options
			}
		}
		options.type = type
		return resetMessage(options)
	}
})
export default showMessage
