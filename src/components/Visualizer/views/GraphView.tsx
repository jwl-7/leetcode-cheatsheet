import styles from './GraphView.module.sass'

import { useId } from 'react'
import { GraphFrame } from '@/visualizations/types'
import clsx from '@utils/clsx'

const RADIUS = 20

export default function GraphView({ frame, size: [width, height] }: { frame: GraphFrame, size: [number, number] }) {
    const markerId = useId()
    const { nodes, edges, active, waiting = [], visited = [], activeEdge, walked } = frame
    const byId = Object.fromEntries(nodes.map(node => [node.id, node]))

    return (
        <div className={styles.container}>
            <svg className={styles.graph} viewBox={`0 0 ${width} ${height}`} style={{ maxWidth: width * 1.3 }} aria-hidden="true">
                <defs>
                    <marker id={markerId} viewBox="0 0 10 10" refX="8" refY="5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto">
                        <path className={styles.head} d="M0 0L10 5L0 10z" />
                    </marker>
                </defs>
                {edges.map(({ from, to, label, directed }) => {
                    const [a, b] = [byId[from], byId[to]]
                    const length = Math.hypot(b.x - a.x, b.y - a.y)
                    const [dx, dy] = [(b.x - a.x) / length, (b.y - a.y) / length]
                    const id = `${from}-${to}`
                    const isWalked = walked ? walked.includes(id) : visited.includes(from) && visited.includes(to)
                    // stops at the rims, the nodes are see-through
                    return (
                        <g key={id} className={clsx(styles.edge, isWalked && styles.walked, activeEdge === id && styles.activeEdge)}>
                            <line
                                x1={a.x + dx * RADIUS}
                                y1={a.y + dy * RADIUS}
                                x2={b.x - dx * RADIUS}
                                y2={b.y - dy * RADIUS}
                                markerEnd={directed ? `url(#${markerId})` : undefined}
                            />
                            {label !== undefined && <text x={(a.x + b.x) / 2 - dy * 12} y={(a.y + b.y) / 2 + dx * 12}>{label}</text>}
                        </g>
                    )
                })}
                {nodes.map(({ id, label, note, x, y }) => (
                    <g
                        key={id}
                        className={clsx(
                            styles.node,
                            waiting.includes(id) && styles.waiting,
                            visited.includes(id) && styles.visited,
                            active === id && styles.active
                        )}
                    >
                        <circle cx={x} cy={y} r={RADIUS} />
                        <text x={x} y={y}>{label}</text>
                        {/* on the outside, away from the edges */}
                        {note !== undefined && (
                            <text className={styles.note} x={x} y={y + (y > height / 2 ? 1 : -1) * (RADIUS + 12)}>{note}</text>
                        )}
                    </g>
                ))}
            </svg>
        </div>
    )
}
