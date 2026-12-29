func fn(root *TreeNode) int {
    level := []*TreeNode{root}
    ans := 0

    for len(level) > 0 {
        nextLevel := []*TreeNode{}
        // TODO: logic for current level
        for _, node := range level {
            // TODO: logic
            if node.Left != nil {
                nextLevel = append(nextLevel, node.Left)
            }
            if node.Right != nil {
                nextLevel = append(nextLevel, node.Right)
            }
        }

        level = nextLevel
    }

    return ans
}
