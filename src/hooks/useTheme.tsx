import { useEffect, useState } from 'react'
import { readLite, readTheme } from '@utils/setTheme'

export function useTheme() {
    const [theme, setTheme] = useState(readTheme)
    const [isLite, setIsLite] = useState(readLite)

    useEffect(() => {
        const root = document.documentElement
        const handleThemeChange = () => {
            setTheme(readTheme())
            setIsLite(readLite())
        }
        root.addEventListener('themeChange', handleThemeChange)
        return () => root.removeEventListener('themeChange', handleThemeChange)
    }, [])

    return { theme, isLite }
}
