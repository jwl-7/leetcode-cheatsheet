const fn = (arr: number[]): number => {
    const check = (x: number): boolean => {
        return BOOLEAN
    }

    let left = MINIMUM_POSSIBLE_ANSWER
    let right = MAXIMUM_POSSIBLE_ANSWER

    while (left <= right) {
        const mid = Math.floor((left + right) / 2)

        if (check(mid)) {
            left = mid + 1
        } else {
            right = mid - 1
        }
    }

    return right
}
