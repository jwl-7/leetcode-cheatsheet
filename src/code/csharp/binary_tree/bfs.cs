public int Fn(TreeNode root)
{
    Queue<TreeNode> que = new();
    que.Enqueue(root);
    int ans = 0;

    while (que.Count > 0)
    {
        int levelSize = que.Count;
        // TODO: logic for current level
        for (int i = 0; i < levelSize; i++)
        {
            TreeNode node = que.Dequeue();
            // TODO: logic
            if (node.left != null)
            {
                que.Enqueue(node.left);
            }
            if (node.right != null)
            {
                que.Enqueue(node.right);
            }
        }
    }

    return ans;
}
