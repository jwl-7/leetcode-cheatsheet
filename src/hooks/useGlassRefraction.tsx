import { RefObject, useEffect } from 'react'
import { useTheme } from '@hooks/useTheme'

const SVG_NS = 'http://www.w3.org/2000/svg'

// red and green hold the x/y push at each pixel: none in the middle, strongest at the rounded rim
const drawDisplacementMap = (width: number, height: number, radius: number, bezel: number): string => {
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')
    if (!ctx) return ''

    const image = ctx.createImageData(width, height)
    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            const px = x + 0.5 - width / 2
            const py = y + 0.5 - height / 2
            const qx = Math.abs(px) - width / 2 + radius
            const qy = Math.abs(py) - height / 2 + radius
            const cornerX = Math.max(qx, 0)
            const cornerY = Math.max(qy, 0)
            const cornerLength = Math.hypot(cornerX, cornerY)
            const depth = radius - cornerLength - Math.min(Math.max(qx, qy), 0)
            const push = Math.max(0, 1 - Math.max(0, depth) / bezel) ** 2

            // points out of the nearest edge
            let nx = cornerLength ? cornerX / cornerLength : Number(qx > qy)
            let ny = cornerLength ? cornerY / cornerLength : Number(qy >= qx)
            nx *= Math.sign(px)
            ny *= Math.sign(py)

            const i = (y * width + x) * 4
            image.data[i] = 128 - nx * push * 127
            image.data[i + 1] = 128 - ny * push * 127
            image.data[i + 2] = 128
            image.data[i + 3] = 255
        }
    }
    ctx.putImageData(image, 0, 0)
    return canvas.toDataURL()
}

const createSvg = (name: string, attributes: Record<string, string>): SVGElement => {
    const element = document.createElementNS(SVG_NS, name)
    for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value)
    return element
}

// bends whatever is behind an element around its edges.
// only chromium can use an svg filter as a backdrop, other browsers keep the plain blur.
// bezel is how far in from the edge the bending reaches, strength is how hard it bends
export function useGlassRefraction(ref: RefObject<HTMLElement | null>, id: string, bezel: number = 26, strength: number = 60) {
    const { isLite } = useTheme()

    useEffect(() => {
        const element = ref.current
        const reducedTransparency = window.matchMedia('(prefers-reduced-transparency: reduce)').matches
        if (!element || isLite || !('userAgentData' in navigator) || reducedTransparency) return

        const svg = createSvg('svg', { width: '0', height: '0', 'aria-hidden': 'true', style: 'position: absolute' })
        const filter = createSvg('filter', {
            id, x: '0', y: '0', width: '100%', height: '100%', 'color-interpolation-filters': 'sRGB'
        })
        const map = createSvg('feImage', { x: '0', y: '0', result: 'map', preserveAspectRatio: 'none' })
        filter.append(map, createSvg('feDisplacementMap', {
            in: 'SourceGraphic', in2: 'map', scale: String(strength), xChannelSelector: 'R', yChannelSelector: 'G'
        }))
        svg.append(filter)
        document.body.append(svg)

        const observer = new ResizeObserver(() => {
            const width = Math.round(element.offsetWidth)
            const height = Math.round(element.offsetHeight)
            if (!width || !height) return
            const radius = Math.min(parseFloat(getComputedStyle(element).borderTopLeftRadius) || 0, width / 2, height / 2)
            map.setAttribute('width', String(width))
            map.setAttribute('height', String(height))
            map.setAttribute('href', drawDisplacementMap(width, height, radius, bezel))
        })
        observer.observe(element)
        element.style.backdropFilter = `blur(3px) url(#${id}) saturate(1.6)`

        return () => {
            observer.disconnect()
            element.style.backdropFilter = ''
            svg.remove()
        }
    }, [ref, id, bezel, strength, isLite])
}
