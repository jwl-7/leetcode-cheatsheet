use std::collections::HashSet;


fn dfs(graph: &[Vec<usize>]) -> i32 {
    let mut stack = vec![START_NODE];
    let mut seen = HashSet::from([START_NODE]);
    let mut ans = 0;

    while let Some(node) = stack.pop() {
        // TODO: logic
        for &neighbor in &graph[node] {
            if seen.insert(neighbor) {
                stack.push(neighbor);
            }
        }
    }

    ans
}
