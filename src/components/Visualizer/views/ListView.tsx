import styles from './ListView.module.sass'

import { useId } from 'react'
import { ListFrame } from '@/visualizations/types'
import clsx from '@utils/clsx'

const STEP = 78
const NODE = 44
const TOP = 34

export default function ListView({ frame, slots }: { frame: ListFrame, slots?: number }) {
    const markerId = useId()
    const { values, next, prev, ids, pointers = [], found = [] } = frame
    const idOf = (index: number) => ids?.[index] ?? index
    // one extra slot at each end for null
    const centerOf = (index: number) => (index + 1.5) * STEP
    const width = ((slots ?? values.length) + 2) * STEP
    const half = NODE / 2 + 3
    // next and prev get a lane each, the turn puts prev in the lower one
    const lane = prev ? -7 : 0
    const pointerTop = TOP + (prev ? 48 : 40)

    const renderLink = (name: string, index: number, target: number) => {
        const reach = Math.abs(target - index) * STEP
        // swings around its own node when it flips, and arches over any nodes it skips
        return (
            <g
                key={`${name}-${idOf(index)}`}
                className={styles.link}
                style={{ transform: `translate(${centerOf(index)}px, ${TOP}px) rotate(${target < index ? 180 : 0}deg)` }}
            >
                <path
                    d={reach > STEP
                        ? `M10 ${-NODE / 2}C30 -38 ${reach - 30} -38 ${reach - 10} ${-NODE / 2 - 2}`
                        : `M${half} ${lane}H${STEP - half}`}
                    markerEnd={`url(#${markerId})`}
                />
            </g>
        )
    }

    return (
        <svg className={styles.list} viewBox={`0 0 ${width} 130`} style={{ maxWidth: width * 1.25 }} aria-hidden="true">
            <defs>
                <marker id={markerId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path className={styles.head} d="M0 0L10 5L0 10z" />
                </marker>
            </defs>
            {[-1, values.length].map(index => (
                <text key={index < 0 ? 'start' : 'end'} className={styles.null} style={{ transform: `translate(${centerOf(index)}px, ${TOP}px)` }}>null</text>
            ))}
            {next.map((target, index) => renderLink('next', index, target))}
            {prev?.map((target, index) => renderLink('prev', index, target))}
            {values.map((value, index) => (
                <g
                    key={idOf(index)}
                    className={clsx(styles.node, pointers.some(pointer => pointer.index === index) && styles.active, found.includes(index) && styles.found)}
                    style={{ transform: `translate(${centerOf(index)}px, ${TOP}px)` }}
                >
                    <rect x={-NODE / 2} y={-NODE / 2} width={NODE} height={NODE} rx="12" />
                    <text>{value}</text>
                </g>
            ))}
            {pointers.map((pointer, i) => {
                const row = pointers.slice(0, i).filter(other => other.index === pointer.index).length
                return (
                    <text
                        key={pointer.label}
                        className={styles.pointer}
                        style={{ transform: `translate(${centerOf(pointer.index)}px, ${pointerTop + row * 18}px)` }}
                    >
                        {pointer.label}
                    </text>
                )
            })}
        </svg>
    )
}
