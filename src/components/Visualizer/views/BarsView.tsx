import styles from './BarsView.module.sass'

import { CSSProperties } from 'react'
import { BarsFrame } from '@/visualizations/types'
import clsx from '@utils/clsx'

export default function BarsView({ frame }: { frame: BarsFrame }) {
    const { bars, active = [], sorted = [], range } = frame
    const max = Math.max(...bars.map(bar => bar.value))

    return (
        <div className={styles.wrapper}>
            <div className={styles.bars} style={{ '--count': bars.length } as CSSProperties}>
                {/* always in id order, so react leaves the elements alone and only their position changes */}
                {bars.map((bar, index) => ({ ...bar, index })).sort((a, b) => a.id - b.id).map(({ id, value, index }) => (
                    <div
                        key={id}
                        className={clsx(
                            styles.bar,
                            active.includes(index) && styles.active,
                            sorted.includes(index) && styles.sorted,
                            range && (index < range[0] || index > range[1]) && styles.faded
                        )}
                        style={{ '--index': index, '--size': value / max } as CSSProperties}
                    >
                        {value}
                    </div>
                ))}
            </div>
        </div>
    )
}
