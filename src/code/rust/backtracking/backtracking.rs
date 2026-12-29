fn backtrack(curr: &mut STATE, OTHER_ARGUMENTS...) -> i32 {
    if BASE_CASE {
        // TODO: modify answer
        return 0;
    }

    let mut ans = 0;

    for ITERATE_OVER_INPUT {
        // TODO: modify current state
        ans += backtrack(curr, OTHER_ARGUMENTS...);
        // TODO: undo modification of current state
    }

    ans
}
