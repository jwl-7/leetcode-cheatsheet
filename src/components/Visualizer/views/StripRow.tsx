import styles from './StripRow.module.sass'

import { Strip, Value } from '@/visualizations/types'
import clsx from '@utils/clsx'

export default function StripRow({ label, values, longest }: Strip & { longest: Value[] }) {
    const renderValues = (items: Value[]) =>
        items.map((value, index) => <span key={`${index}-${value}`} className={styles.value}>{value}</span>)

    return (
        <div className={styles.strip}>
            <span className={styles.label}>{label}</span>
            <div className={styles.content}>
                <div className={clsx(styles.values, styles.longest)} aria-hidden="true">{renderValues(longest)}</div>
                <div className={styles.values}>{renderValues(values)}</div>
            </div>
        </div>
    )
}
