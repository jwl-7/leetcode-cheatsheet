import styles from './Visualizer.module.sass'

import { ReactNode, useEffect, useMemo, useRef, useState } from 'react'
import { Strip, Value, Visualization } from '@/visualizations/types'
import { useAnimationsHidden } from '@hooks/useAnimationsHidden'
import prefersReducedMotion from '@utils/prefersReducedMotion'
import ArrayView from './views/ArrayView'
import BarsView from './views/BarsView'
import BitsView from './views/BitsView'
import GraphView from './views/GraphView'
import GridView from './views/GridView'
import ListView from './views/ListView'
import StackView from './views/StackView'
import StripRow from './views/StripRow'

const STEP_MS = 1500
const SETTLE_MS = 600
const SPEEDS = [0.5, 1, 2]

// each view only gets the frames made for it, which typescript can't follow through the index
const renderView = (visualization: Visualization, frame: any, strips: ReactNode) => {
    switch (visualization.view) {
        case 'array': return <ArrayView frame={frame} />
        case 'bars': return <BarsView frame={frame} />
        case 'list': return <ListView frame={frame} slots={visualization.slots} />
        case 'stack': return <StackView frame={frame} depth={visualization.depth}>{strips}</StackView>
        case 'graph': return <GraphView frame={frame} size={visualization.size} />
        case 'grid': return <GridView frame={frame} />
        case 'bits': return <BitsView frame={frame} width={visualization.width} />
    }
}

// the longest each strip gets, so it can hold that space from the start
const getLongestStrips = (frames: { strips?: Strip[] }[]) => {
    const longest: Record<string, Value[]> = {}
    const lengthOf = (values: Value[]) => values.reduce<number>((total, value) => total + 3 + String(value).length, 0)

    for (const { label, values } of frames.flatMap(frame => frame.strips ?? [])) {
        if (!longest[label] || lengthOf(values) > lengthOf(longest[label])) longest[label] = values
    }
    return longest
}

export default function Visualizer({ visualization }: { visualization: Visualization }) {
    const [isHidden, setIsHidden] = useAnimationsHidden()

    if (isHidden) {
        return <button className={styles.toggle} onClick={() => setIsHidden(false)}>show animations</button>
    }
    return <Player visualization={visualization} onHide={() => setIsHidden(true)} />
}

function Player({ visualization, onHide }: { visualization: Visualization, onHide: VoidFunction }) {
    const ref = useRef<HTMLDivElement>(null)
    const frames = useMemo(() => visualization.build(), [visualization])
    const longestStrips = useMemo(() => getLongestStrips(frames), [frames])
    const [index, setIndex] = useState(0)
    const [isPlaying, setIsPlaying] = useState(false)
    const [isVisible, setIsVisible] = useState(false)
    const [speed, setSpeed] = useState(1)
    const hasStarted = useRef(false)

    const lastIndex = frames.length - 1
    const frame = frames[index]
    const strips = frame.strips?.map(strip => (
        <StripRow key={strip.label} {...strip} longest={longestStrips[strip.label]} />
    ))

    useEffect(() => {
        if (!ref.current) return
        const observer = new IntersectionObserver(
            ([entry]) => setIsVisible(entry.intersectionRatio >= 0.6),
            { threshold: [0, 0.6] }
        )
        observer.observe(ref.current)
        return () => observer.disconnect()
    }, [])

    // plays by itself once, after the page has settled here rather than scrolled past
    useEffect(() => {
        if (!isVisible || hasStarted.current || prefersReducedMotion()) return
        const timer = setTimeout(() => {
            if (hasStarted.current) return
            hasStarted.current = true
            setIsPlaying(true)
        }, SETTLE_MS)
        return () => clearTimeout(timer)
    }, [isVisible])

    // off screen it holds its place, and carries on when it's back
    useEffect(() => {
        if (!isPlaying || !isVisible) return
        if (index >= lastIndex) {
            setIsPlaying(false)
            return
        }
        const timer = setTimeout(() => setIndex(index + 1), (visualization.stepMs ?? STEP_MS) / speed)
        return () => clearTimeout(timer)
    }, [isPlaying, isVisible, index, lastIndex, speed, visualization])

    const goTo = (next: number) => {
        hasStarted.current = true
        setIsPlaying(false)
        setIndex(Math.min(Math.max(next, 0), lastIndex))
    }

    const togglePlay = () => {
        hasStarted.current = true
        if (!isPlaying && index === lastIndex) setIndex(0)
        setIsPlaying(!isPlaying)
    }

    const changeSpeed = () => setSpeed(SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length])

    return (
        <div ref={ref} className={styles.visualizer} role="group" aria-label={`Animation: ${visualization.goal}`}>
            <div className={styles.header}>
                <p className={styles.goal}>{visualization.goal}</p>
                <div className={styles.stats}>
                    {frame.stats?.map(({ label, value }) => (
                        <span key={label} className={styles.stat}>{label} <b>{value}</b></span>
                    ))}
                </div>
            </div>
            {renderView(visualization, frame, strips)}
            {strips && visualization.view !== 'stack' && <div className={styles.strips}>{strips}</div>}
            <p className={styles.caption} aria-live={isPlaying ? 'off' : 'polite'}>{frame.caption}</p>
            <div className={styles.controls}>
                <button aria-label="previous step" disabled={index === 0} onClick={() => goTo(index - 1)}>
                    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h2.5v14H6zM19 5v14L9.5 12z" /></svg>
                </button>
                <button aria-label={isPlaying ? 'pause' : 'play'} onClick={togglePlay}>
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d={isPlaying ? 'M6 5h4v14H6zM14 5h4v14h-4z' : 'M7 4.5v15L20 12z'} />
                    </svg>
                </button>
                <button aria-label="next step" disabled={index === lastIndex} onClick={() => goTo(index + 1)}>
                    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M15.500 5H18v14h-2.500zM5 5v14l9.500-7z" /></svg>
                </button>
                <input
                    type="range"
                    aria-label="step"
                    aria-valuetext={`step ${index + 1} of ${frames.length}`}
                    min={0}
                    max={lastIndex}
                    value={index}
                    onChange={event => goTo(Number(event.target.value))}
                />
                <button aria-label={`speed ${speed}x`} className={styles.speed} onClick={changeSpeed}>{speed}x</button>
                <button className={styles.hide} aria-label="hide animations" title="Hide all animations" onClick={onHide}>hide</button>
            </div>
        </div>
    )
}
