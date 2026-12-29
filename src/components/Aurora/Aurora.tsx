import styles from './Aurora.module.sass'

// colorful backdrop for the glass look, gives the glass something to tint and bend
export default function Aurora() {
    return <div className={styles.aurora} aria-hidden="true" />
}
