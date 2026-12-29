const dfs = (root: TreeNode | null): number => {
    if (!root) {
        return 0
    }

    let ans = 0

    // TODO: logic
    ans += dfs(root.left)
    ans += dfs(root.right)

    return ans
}
