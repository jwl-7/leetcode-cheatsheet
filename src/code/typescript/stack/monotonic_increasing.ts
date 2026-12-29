const fn = (arr: number[]): number => {
    const stack: number[] = []
    let ans = 0

    for (const num of arr) {
        while (stack.length && stack[stack.length - 1] > num) {
            // TODO: logic
            stack.pop()
        }
        stack.push(num)
    }

    return ans
}
