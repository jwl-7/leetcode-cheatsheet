public int Dfs(TreeNode root)
{
    if (root == null)
    {
        return 0;
    }

    int ans = 0;

    // TODO: logic
    ans += Dfs(root.left);
    ans += Dfs(root.right);

    return ans;
}
