use std::collections::HashMap;


fn solve(arr: &[i32]) -> i32 {
    let mut memo = HashMap::new();
    dp(STATE_FOR_WHOLE_INPUT, arr, &mut memo)
}

fn dp(STATE: STATE_TYPE, arr: &[i32], memo: &mut HashMap<STATE_TYPE, i32>) -> i32 {
    if BASE_CASE {
        return 0;
    }

    if let Some(&cached) = memo.get(&STATE) {
        return cached;
    }

    let ans = RECURRENCE_RELATION(STATE);
    memo.insert(STATE, ans);
    ans
}
