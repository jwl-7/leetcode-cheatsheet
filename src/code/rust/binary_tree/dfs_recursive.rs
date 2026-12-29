use std::cell::RefCell;
use std::rc::Rc;


fn dfs(root: &Option<Rc<RefCell<TreeNode>>>) -> i32 {
    let Some(node) = root else {
        return 0;
    };

    let node = node.borrow();
    let mut ans = 0;

    // TODO: logic
    ans += dfs(&node.left);
    ans += dfs(&node.right);

    ans
}
