func fn(arr []int) int {
    memo := map[STATE_TYPE]int{}

    var dp func(STATE STATE_TYPE) int
    dp = func(STATE STATE_TYPE) int {
        if BASE_CASE {
            return 0
        }

        if cached, ok := memo[STATE]; ok {
            return cached
        }

        ans := RECURRENCE_RELATION(STATE)
        memo[STATE] = ans
        return ans
    }

    return dp(STATE_FOR_WHOLE_INPUT)
}
