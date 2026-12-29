export type Theme = 'light' | 'dark'

const root = document.documentElement
const notify = () => root.dispatchEvent(new Event('themeChange'))

export const readTheme = () => (root.getAttribute('data-theme') ?? 'light') as Theme
export const readLite = () => root.hasAttribute('data-lite')

export function setTheme(theme: Theme) {
    root.setAttribute('data-theme', theme)
    try {
        // index.html reads this back before the first paint
        localStorage.setItem('theme', theme)
    } catch {
        // storage is blocked, the choice just won't be remembered
    }
    notify()
}

// drops the heaviest effects until the next visit
export function setLite() {
    root.setAttribute('data-lite', '')
    notify()
}
