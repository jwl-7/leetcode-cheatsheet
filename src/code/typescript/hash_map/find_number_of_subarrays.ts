const fn = (arr: number[], k: number): number => {
    const counts = new Map([[0, 1]])
    let ans = 0
    let curr = 0

    for (const num of arr) {
        // TODO: logic to change curr
        ans += counts.get(curr - k) ?? 0
        counts.set(curr, (counts.get(curr) ?? 0) + 1)
    }

    return ans
}
