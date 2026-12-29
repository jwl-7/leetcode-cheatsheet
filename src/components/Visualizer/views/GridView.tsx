import styles from './GridView.module.sass'

import { CSSProperties } from 'react'
import { GridFrame } from '@/visualizations/types'
import clsx from '@utils/clsx'

export default function GridView({ frame }: { frame: GridFrame }) {
    const { rows, columns, cells, active = [], found = [] } = frame

    return (
        <div className={styles.wrapper}>
            <div className={styles.grid} style={{ '--rows': rows, '--columns': columns } as CSSProperties}>
                {cells.map(({ id, value, row, column, plain }) => (
                    <div
                        key={id}
                        className={clsx(styles.cell, plain && styles.plain, found.includes(id) && styles.found, active.includes(id) && styles.active)}
                        style={{ '--row': row, '--column': column } as CSSProperties}
                    >
                        {value}
                    </div>
                ))}
            </div>
        </div>
    )
}
