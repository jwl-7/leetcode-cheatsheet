import styles from './ArrayView.module.sass'

import { CSSProperties } from 'react'
import { ArrayFrame } from '@/visualizations/types'
import clsx from '@utils/clsx'

export default function ArrayView({ frame }: { frame: ArrayFrame }) {
    const { values, pointers = [], window: bounds, found = [] } = frame

    return (
        <div className={styles.wrapper}>
            <div className={styles.array} style={{ '--count': values.length, '--rows': Math.max(pointers.length, 2) } as CSSProperties}>
                {bounds && (
                    <div
                        className={styles.window}
                        style={{ '--start': bounds[0], '--size': bounds[1] - bounds[0] + 1 } as CSSProperties}
                    />
                )}
                <div className={styles.cells}>
                    {values.map((value, index) => {
                        const isActive = pointers.some(pointer => pointer.index === index)
                        return (
                            <div
                                key={index}
                                className={clsx(styles.cell, isActive && styles.active, found.includes(index) && styles.found, value === null && styles.empty)}
                            >
                                {value}
                            </div>
                        )
                    })}
                </div>
                <div className={styles.pointers}>
                    {pointers.map((pointer, i) => {
                        // pointers on the same cell stack instead of covering each other
                        const row = pointers.slice(0, i).filter(other => other.index === pointer.index).length
                        return (
                            <div
                                key={pointer.label}
                                className={styles.pointer}
                                style={{ '--index': pointer.index, '--row': row } as CSSProperties}
                            >
                                {pointer.label}
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}
