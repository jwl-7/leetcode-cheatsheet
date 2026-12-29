fn solve(arr: &[i32]) -> i32 {
    let mut stack: Vec<i32> = vec![];
    let mut ans = 0;

    for &num in arr {
        while stack.last().is_some_and(|&top| top > num) {
            // TODO: logic
            stack.pop();
        }
        stack.push(num);
    }

    ans
}
