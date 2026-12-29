import styles from './BitsView.module.sass'

import { CSSProperties } from 'react'
import { BitsFrame } from '@/visualizations/types'
import clsx from '@utils/clsx'

export default function BitsView({ frame, width }: { frame: BitsFrame, width: number }) {
    const { rows, active = [], found } = frame
    const positions = Array.from({ length: width }, (_, i) => width - 1 - i)

    return (
        <div className={styles.wrapper}>
            <div className={styles.bits} style={{ '--width': width } as CSSProperties}>
                <span />
                {positions.map(position => <span key={position} className={styles.position}>{position}</span>)}
                <span />
                {rows.map(({ label, value }, row) => (
                    <div key={row} className={clsx(styles.row, value === null && styles.empty)}>
                        <span className={styles.label}>{label}</span>
                        {positions.map(position => {
                            const bit = ((value ?? 0) >> position) & 1
                            return (
                                <span
                                    key={position}
                                    className={clsx(
                                        styles.bit,
                                        bit === 1 && styles.on,
                                        bit === 1 && row === found && styles.found,
                                        active.includes(position) && styles.active
                                    )}
                                >
                                    {bit}
                                </span>
                            )
                        })}
                        <span className={styles.decimal}>{value}</span>
                    </div>
                ))}
            </div>
        </div>
    )
}
