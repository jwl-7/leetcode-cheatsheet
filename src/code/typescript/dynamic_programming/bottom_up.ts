const fn = (arr: number[]): number => {
    if (BASE_CASE) {
        return 0
    }

    const dp: number[] = new Array(STATE_FOR_WHOLE_INPUT + 1).fill(BASE_CASE)

    for (let STATE = SMALLEST_SUBPROBLEM; STATE <= STATE_FOR_WHOLE_INPUT; STATE++) {
        if (BASE_CASE) {
            dp[STATE] = BASE_CASE
        } else {
            dp[STATE] = RECURRENCE_RELATION(STATE)
        }
    }

    return dp[STATE_FOR_WHOLE_INPUT]
}
