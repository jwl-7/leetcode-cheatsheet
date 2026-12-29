const fn = (root: TreeNode): number => {
    let level = [root]
    let ans = 0

    while (level.length) {
        const nextLevel: TreeNode[] = []
        // TODO: logic for current level
        for (const node of level) {
            // TODO: logic
            if (node.left) {
                nextLevel.push(node.left)
            }
            if (node.right) {
                nextLevel.push(node.right)
            }
        }

        level = nextLevel
    }

    return ans
}
