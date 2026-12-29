use std::collections::HashSet;


fn solve(graph: &[Vec<usize>]) -> i32 {
    let mut seen = HashSet::from([START_NODE]);
    dfs(START_NODE, graph, &mut seen)
}

fn dfs(node: usize, graph: &[Vec<usize>], seen: &mut HashSet<usize>) -> i32 {
    let mut ans = 0;
    // TODO: logic
    for &neighbor in &graph[node] {
        if seen.insert(neighbor) {
            ans += dfs(neighbor, graph, seen);
        }
    }

    ans
}
