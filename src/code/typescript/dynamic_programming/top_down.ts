const fn = (arr: number[]): number => {
    const memo = new Map<STATE_TYPE, number>()

    const dp = (STATE: STATE_TYPE): number => {
        if (BASE_CASE) {
            return 0
        }

        const cached = memo.get(STATE)

        if (cached !== undefined) {
            return cached
        }

        const ans = RECURRENCE_RELATION(STATE)
        memo.set(STATE, ans)
        return ans
    }

    return dp(STATE_FOR_WHOLE_INPUT)
}
