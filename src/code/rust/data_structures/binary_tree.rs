use std::fmt::Display;


struct TreeNode<T> {
    data: T,
    left: Option<Box<TreeNode<T>>>,
    right: Option<Box<TreeNode<T>>>,
}

struct BinaryTree<T> {
    root: Option<Box<TreeNode<T>>>,
}

impl<T: Display> BinaryTree<T> {
    fn new() -> Self {
        Self { root: None }
    }

    fn insert(&mut self, data: T) {
        Self::insert_node(&mut self.root, data);
    }

    fn insert_node(node: &mut Option<Box<TreeNode<T>>>, data: T) {
        match node {
            None => *node = Some(Box::new(TreeNode { data, left: None, right: None })),
            Some(node) if node.left.is_some() && node.right.is_none() => {
                Self::insert_node(&mut node.right, data)
            }
            Some(node) => Self::insert_node(&mut node.left, data),
        }
    }

    fn print(&self) {
        print!("{}", Self::print_tree(&self.root, "", true));
    }

    fn print_tree(node: &Option<Box<TreeNode<T>>>, prefix: &str, is_left: bool) -> String {
        let Some(node) = node else {
            return String::new();
        };

        let (branch, above, below) = if is_left {
            ("└── ", "│   ", "    ")
        } else {
            ("┌── ", "    ", "│   ")
        };

        let right = Self::print_tree(&node.right, &format!("{prefix}{above}"), false);
        let left = Self::print_tree(&node.left, &format!("{prefix}{below}"), true);

        format!("{right}{prefix}{branch}{}\n{left}", node.data)
    }
}
