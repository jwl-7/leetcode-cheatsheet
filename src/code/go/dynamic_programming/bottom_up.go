func fn(arr []int) int {
    if BASE_CASE {
        return 0
    }

    dp := make([]int, STATE_FOR_WHOLE_INPUT+1)

    for STATE := SMALLEST_SUBPROBLEM; STATE <= STATE_FOR_WHOLE_INPUT; STATE++ {
        if BASE_CASE {
            dp[STATE] = BASE_CASE
        } else {
            dp[STATE] = RECURRENCE_RELATION(STATE)
        }
    }

    return dp[STATE_FOR_WHOLE_INPUT]
}
