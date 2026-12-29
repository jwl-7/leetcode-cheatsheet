public int Dfs(TreeNode root)
{
    Stack<TreeNode> stack = new();
    stack.Push(root);
    int ans = 0;

    while (stack.Count > 0)
    {
        TreeNode node = stack.Pop();
        // TODO: logic
        if (node.left != null)
        {
            stack.Push(node.left);
        }
        if (node.right != null)
        {
            stack.Push(node.right);
        }
    }

    return ans;
}
