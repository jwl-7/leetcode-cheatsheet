import { useEffect } from 'react'
import { setLite } from '@utils/setTheme'

const WARM_UP_MS = 2000
const WINDOW_MS = 1000
const MAX_WINDOWS = 15
const MIN_FPS = 24

// watches the frame rate for a little while after load, and drops the heaviest effects
// when two seconds in a row are slow, e.g. when hardware acceleration is off
export function useLiteEffects() {
    useEffect(() => {
        let frame = 0
        let frames = 0
        let windows = 0
        let slowWindows = 0
        let windowStart = 0

        const measure = (time: number) => {
            frames++
            const elapsed = time - windowStart
            if (elapsed >= WINDOW_MS) {
                // much longer than a window means the tab was in the background
                if (elapsed < WINDOW_MS * 2) {
                    slowWindows = frames * 1000 / elapsed < MIN_FPS ? slowWindows + 1 : 0
                    windows++
                }
                if (slowWindows === 2) return setLite()
                if (windows === MAX_WINDOWS) return
                frames = 0
                windowStart = time
            }
            frame = requestAnimationFrame(measure)
        }

        const timer = setTimeout(() => {
            windowStart = performance.now()
            frame = requestAnimationFrame(measure)
        }, WARM_UP_MS)

        return () => {
            clearTimeout(timer)
            cancelAnimationFrame(frame)
        }
    }, [])
}
