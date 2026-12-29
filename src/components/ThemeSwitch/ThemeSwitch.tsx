import styles from './ThemeSwitch.module.sass'
import { useTheme } from '@hooks/useTheme'
import { setTheme } from '@utils/setTheme'
import Cloud from './Cloud'

export default function ThemeSwitch() {
    const { theme } = useTheme()

    return (
        <div className={styles.container}>
            <input
                className={styles.input}
                aria-label="theme switch"
                id="theme-switch"
                type="checkbox"
                checked={theme === 'light'}
                onChange={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            />
            <label className={styles.label} htmlFor="theme-switch">
                <span className={styles.indicator} />
                <span className={styles.decoration} />
                {theme === 'light' && <Cloud />}
            </label>
        </div>
    )
}
