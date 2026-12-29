import { useSyncExternalStore } from 'react'

const KEY = 'hideAnimations'
const listeners = new Set<VoidFunction>()

const load = () => {
    try {
        return localStorage.getItem(KEY) === 'true'
    } catch {
        return false
    }
}

let isHidden = load()

const subscribe = (listener: VoidFunction) => {
    listeners.add(listener)
    return () => { listeners.delete(listener) }
}

const setIsHidden = (value: boolean) => {
    isHidden = value
    try {
        localStorage.setItem(KEY, String(value))
    } catch {
        // storage is blocked, the choice just won't be remembered
    }
    listeners.forEach(listener => listener())
}

// one switch for every animation on the page
export function useAnimationsHidden() {
    return [useSyncExternalStore(subscribe, () => isHidden), setIsHidden] as const
}
