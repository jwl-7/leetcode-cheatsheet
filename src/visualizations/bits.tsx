import { BitsFrame, BitsVisualization } from './types'

const WIDTH = 8

type Row = [label: string, value: number | null]

const animate = (goal: string, steps: (push: (caption: string, rows: Row[], extras?: Omit<BitsFrame, 'caption' | 'rows'>) => void) => void): BitsVisualization => ({
    view: 'bits',
    goal,
    width: WIDTH,
    build: () => {
        const frames: BitsFrame[] = []
        steps((caption, rows, extras) => {
            frames.push({ caption, rows: rows.map(([label, value]) => ({ label, value })), ...extras })
        })
        return frames
    }
})

export const testKthBit = animate('Check if bit 3 of 41 is on', push => {
    const [num, k] = [41, 3]
    const rows = (mask: number | null, result: number | null): Row[] => [['num', num], ['mask', mask], ['result', result]]

    push(`${num} in binary. We want bit ${k}, counting from the right`, rows(null, null), { active: [k] })
    push('Make a mask, starting with just 1', rows(1, null), { active: [0] })
    push(`1 << ${k} moves it to bit ${k}`, rows(1 << k, null), { active: [k] })
    push('num & mask keeps a bit only where both have a 1', rows(1 << k, num & (1 << k)), { found: 2 })
    push(`The result isn't 0, so bit ${k} is on`, rows(1 << k, num & (1 << k)), { active: [k], found: 2 })
})

export const setKthBit = animate('Turn on bit 2 of 41', push => {
    const [num, k] = [41, 2]
    const rows = (mask: number | null, result: number | null): Row[] => [['num', num], ['mask', mask], ['result', result]]

    push(`${num} in binary. Bit ${k}, counting from the right, is 0`, rows(null, null), { active: [k] })
    for (let shift = 0; shift <= k; shift++) {
        push(shift ? `1 << ${shift} moves it to bit ${shift}` : 'Make a mask, starting with just 1', rows(1 << shift, null), { active: [shift] })
    }
    push('num | mask gives 1 wherever either number has a 1', rows(1 << k, num | (1 << k)), { found: 2 })
    push(`Only bit ${k} changed, so ${num} becomes ${num | (1 << k)}`, rows(1 << k, num | (1 << k)), { active: [k], found: 2 })
})

export const clearKthBit = animate('Turn off bit 3 of 41', push => {
    const [num, k] = [41, 3]
    const bit = 1 << k
    // cut to 8 bits, so it reads as a plain number
    const mask = ~bit & 0xff
    const rows = (...[shifted, flipped, result]: (number | null)[]): Row[] =>
        [['num', num], [`1 << ${k}`, shifted], ['mask', flipped], ['result', result]]

    push(`${num} in binary. Bit ${k}, counting from the right, is 1`, rows(null, null, null), { active: [k] })
    push(`1 << ${k} has only bit ${k} on`, rows(bit, null, null), { active: [k] })
    push(`~ flips every bit, so the mask is all 1s except bit ${k}`, rows(bit, mask, null), { active: [k] })
    push('num & mask keeps every bit where the mask has a 1', rows(bit, mask, num & mask), { found: 3 })
    push(`Only bit ${k} changed, so ${num} becomes ${num & mask}`, rows(bit, mask, num & mask), { active: [k], found: 3 })
})

export const toggleKthBit = animate('Flip bit 3 of 41, then flip it back', push => {
    const [num, k] = [41, 3]
    const mask = 1 << k
    const flipped = num ^ mask
    const rows = (value: number, shifted: number | null, result: number | null): Row[] => [['num', value], ['mask', shifted], ['result', result]]

    push(`${num} in binary. Bit ${k}, counting from the right, is 1`, rows(num, null, null), { active: [k] })
    push(`1 << ${k} makes a mask with only bit ${k} on`, rows(num, mask, null), { active: [k] })
    push('num ^ mask gives 1 where the two bits differ', rows(num, mask, flipped), { found: 2 })
    push(`Bit ${k} went from 1 to 0, so ${num} becomes ${flipped}`, rows(num, mask, flipped), { active: [k], found: 2 })
    push(`Now do the same to ${flipped}`, rows(flipped, mask, null), { active: [k] })
    push(`Bit ${k} goes back to 1, and we have ${num} again`, rows(flipped, mask, flipped ^ mask), { active: [k], found: 2 })
})

export const getRightmostBit = animate('Keep only the lowest 1 of 40', push => {
    const num = 40
    const rows = (...[inverted, negative, result]: (number | null)[]): Row[] =>
        [['num', num], ['~num', inverted], ['-num', negative], ['result', result]]

    push(`${num} in binary. Its lowest 1 is bit 3`, rows(null, null, null), { active: [3] })
    push('To get -num, first flip every bit', rows(~num, null, null))
    push('Then add 1, which carries up to bit 3', rows(~num, -num, null), { active: [0, 1, 2, 3] })
    push('num and -num now only share that one 1', rows(~num, -num, null), { active: [3] })
    push(`num & -num leaves just bit 3, which is ${num & -num}`, rows(~num, -num, num & -num), { active: [3], found: 3 })
})

export const countSetBits = animate('Count the 1s in 45', push => {
    const num = 45
    let count = 0
    const stats = () => [{ label: 'count', value: count }]

    push(`Write ${num} in binary`, [['num', num]], { stats: stats() })
    for (let position = num.toString(2).length - 1; position >= 0; position--) {
        const bit = (num >> position) & 1
        count += bit
        push(bit ? `Bit ${position} is a 1, that makes ${count}` : `Bit ${position} is a 0, skip it`, [['num', num]], { active: [position], stats: stats() })
    }
    push(`${num} has ${count} bits set`, [['num', num]], { found: 0, stats: stats() })
})

export const multiplyPowerOfTwo = animate('Multiply 5 by 2³ by shifting', push => {
    const [num, k] = [5, 3]

    push(`${num} in binary`, [['num', num], ['result', num]])
    for (let shift = 1; shift <= k; shift++) {
        push(`Move every bit left and add a 0. ${num << (shift - 1)} doubles to ${num << shift}`, [['num', num], ['result', num << shift]])
    }
    push(`${k} shifts doubled it ${k} times: ${num} × ${2 ** k} = ${num << k}`, [['num', num], ['result', num << k]], { found: 1 })
})

export const dividePowerOfTwo = animate('Divide 45 by 2³ by shifting', push => {
    const [num, k] = [45, 3]

    push(`${num} in binary`, [['num', num], ['result', num]])
    for (let shift = 1; shift <= k; shift++) {
        const before = num >> (shift - 1)
        push(`Shift right. ${before} halves to ${num >> shift}${before % 2 ? ', and the last 1 drops off' : ''}`, [['num', num], ['result', num >> shift]])
    }
    push(`${num} / ${2 ** k} = ${num >> k}, rounded down`, [['num', num], ['result', num >> k]], { found: 1 })
})

export const checkPowerOfTwo = animate('Check if 32 and 40 are powers of 2', push => {
    const rows = (num: number, less: number | null, result: number | null): Row[] => [['num', num], ['num - 1', less], ['result', result]]

    push('32 in binary. A power of 2 has a single 1', rows(32, null, null), { active: [5] })
    push('Taking away 1 turns that bit off and every bit below it on', rows(32, 31, null), { active: [0, 1, 2, 3, 4, 5] })
    push('They share no 1s, so num & (num - 1) is 0. 32 is a power of 2', rows(32, 31, 32 & 31))
    push('Now 40, which has two 1s', rows(40, null, null), { active: [3, 5] })
    push('Taking away 1 only changes the lowest 1 and the bits below it', rows(40, 39, null), { active: [0, 1, 2, 3] })
    push("Bit 5 is still on in both, so 40 is not a power of 2", rows(40, 39, 40 & 39), { active: [5], found: 2 })
})

export const swapVariables = animate('Swap 12 and 10 without a third variable', push => {
    let [num1, num2] = [12, 10]
    const rows = (): Row[] => [['num1', num1], ['num2', num2]]

    push('^ gives 1 where two bits differ', rows())
    num1 ^= num2
    push(`num1 ^= num2. num1 now marks where 12 and 10 differ`, rows(), { active: [1, 2] })
    num2 ^= num1
    push('num2 ^= num1. Flipping those bits in 10 makes it 12', rows(), { active: [1, 2], found: 1 })
    num1 ^= num2
    push('num1 ^= num2. Taking 12 back out of num1 leaves 10', rows(), { active: [2, 3], found: 0 })
    push(`Swapped: num1 is ${num1} and num2 is ${num2}`, rows())
})
