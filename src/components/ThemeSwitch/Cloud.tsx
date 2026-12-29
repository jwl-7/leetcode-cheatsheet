import styles from './ThemeSwitch.module.sass'
import { useEffect, useRef } from 'react'
import prefersReducedMotion from '@utils/prefersReducedMotion'

const SECONDS = 8
const LEFT = 8
const RIGHT = 38
const TOP = 4.5
const SCALE = 0.84
const SHAPE = 'M14 32a10 10 0 0 1-1-19.9A15 15 0 0 1 41 10a11 11 0 0 1 5 22z'

// a canvas rather than a css animation: firefox snaps slow css movement to whole pixels, which
// makes a drift this gentle tick along like it's running at 8fps
export default function Cloud() {
    const canvasRef = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = canvasRef.current
        const ctx = canvas?.getContext('2d')
        if (!canvas || !ctx) return

        const shape = new Path2D(SHAPE)
        let frame = 0

        const draw = (time: number) => {
            const dpr = window.devicePixelRatio || 1
            const width = Math.round(canvas.clientWidth * dpr)
            const height = Math.round(canvas.clientHeight * dpr)
            if (canvas.width !== width || canvas.height !== height) {
                canvas.width = width
                canvas.height = height
            }
            // starts over the sun, eases to a stop at each end
            const drift = (1 + Math.cos(time / 1000 / SECONDS * Math.PI * 2)) / 2
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
            ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight)
            ctx.translate(LEFT + (RIGHT - LEFT) * drift, TOP)
            ctx.scale(SCALE, SCALE)
            ctx.fillStyle = '#ffffff'
            ctx.fill(shape)
        }
        if (prefersReducedMotion()) {
            draw(0)
            return
        }

        let startTime = 0
        const loop = (now: number) => {
            startTime ||= now
            draw(now - startTime)
            frame = requestAnimationFrame(loop)
        }
        frame = requestAnimationFrame(loop)
        return () => cancelAnimationFrame(frame)
    }, [])

    return <canvas ref={canvasRef} className={styles.cloud} aria-hidden="true" />
}
