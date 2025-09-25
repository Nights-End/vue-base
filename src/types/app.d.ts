type ThemeType = 'game' | 'plot'

declare interface Theme {
	index: number
	imageName: string
	isActive: string // 'is-active' | ''
	id: string
	name: string
}

declare interface ThemeGroup {
	name: string
	list: Theme[]
}

interface Option {
	option_id: string
	text: string
}
interface Step {
	imageUrl?: string
	aiResponse?: string
	options: Option[]
	selectedOption?: Option
}

interface RequestStep {
	appName: string
	appType: string
	materials: Material[]
}

interface Material {
	imageUrl: string
	text: string
	userInput: string
}
