import styles from './StackView.module.sass'

import { CSSProperties, ReactNode } from 'react'
import { StackFrame } from '@/visualizations/types'
import ArrayView from './ArrayView'

interface StackViewProps {
    frame: StackFrame
    depth: number
    children?: ReactNode
}

export default function StackView({ frame, depth, children }: StackViewProps) {
    return (
        <div className={styles.container}>
            <div className={styles.input}>
                <ArrayView frame={frame.array} />
                {children}
            </div>
            <div className={styles.stackWrapper}>
                <div className={styles.stack} style={{ '--depth': depth } as CSSProperties}>
                    {frame.stack.map(item => <div key={item.id} className={styles.item}>{item.value}</div>)}
                </div>
                <span className={styles.label}>stack</span>
            </div>
        </div>
    )
}
