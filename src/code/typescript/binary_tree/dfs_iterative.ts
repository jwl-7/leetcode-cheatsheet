const dfs = (root: TreeNode): number => {
    const stack = [root]
    let ans = 0

    while (stack.length) {
        const node = stack.pop()!
        // TODO: logic
        if (node.left) {
            stack.push(node.left)
        }
        if (node.right) {
            stack.push(node.right)
        }
    }

    return ans
}
