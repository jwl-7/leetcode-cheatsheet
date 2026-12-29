func dfs(root *TreeNode) int {
    if root == nil {
        return 0
    }

    ans := 0

    // TODO: logic
    ans += dfs(root.Left)
    ans += dfs(root.Right)

    return ans
}
