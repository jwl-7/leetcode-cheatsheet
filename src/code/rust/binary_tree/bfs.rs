use std::cell::RefCell;
use std::rc::Rc;


fn bfs(root: Rc<RefCell<TreeNode>>) -> i32 {
    let mut level = vec![root];
    let mut ans = 0;

    while !level.is_empty() {
        let mut next_level = vec![];
        // TODO: logic for current level
        for node in level {
            let node = node.borrow();
            // TODO: logic
            if let Some(left) = &node.left {
                next_level.push(Rc::clone(left));
            }
            if let Some(right) = &node.right {
                next_level.push(Rc::clone(right));
            }
        }

        level = next_level;
    }

    ans
}
