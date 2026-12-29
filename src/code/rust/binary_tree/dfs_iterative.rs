use std::cell::RefCell;
use std::rc::Rc;


fn dfs(root: Rc<RefCell<TreeNode>>) -> i32 {
    let mut stack = vec![root];
    let mut ans = 0;

    while let Some(node) = stack.pop() {
        let node = node.borrow();
        // TODO: logic
        if let Some(left) = &node.left {
            stack.push(Rc::clone(left));
        }
        if let Some(right) = &node.right {
            stack.push(Rc::clone(right));
        }
    }

    ans
}
