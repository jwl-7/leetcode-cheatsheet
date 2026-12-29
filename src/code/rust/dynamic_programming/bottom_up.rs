fn solve(arr: &[i32]) -> i32 {
    if BASE_CASE {
        return 0;
    }

    let mut dp = vec![BASE_CASE; STATE_FOR_WHOLE_INPUT + 1];

    for STATE in SMALLEST_SUBPROBLEM..=STATE_FOR_WHOLE_INPUT {
        if BASE_CASE {
            dp[STATE] = BASE_CASE;
        } else {
            dp[STATE] = RECURRENCE_RELATION(STATE);
        }
    }

    dp[STATE_FOR_WHOLE_INPUT]
}
