use std::fmt::Display;


struct ListNode<T> {
    data: T,
    next: Option<Box<ListNode<T>>>,
}

struct LinkedList<T> {
    head: Option<Box<ListNode<T>>>,
}

impl<T: PartialEq + Display> LinkedList<T> {
    fn new() -> Self {
        Self { head: None }
    }

    fn append(&mut self, data: T) {
        let mut curr = &mut self.head;

        while let Some(node) = curr {
            curr = &mut node.next;
        }

        *curr = Some(Box::new(ListNode { data, next: None }));
    }

    fn delete(&mut self, data: T) {
        let mut curr = &mut self.head;

        while curr.as_ref().is_some_and(|node| node.data != data) {
            curr = &mut curr.as_mut().unwrap().next;
        }

        if let Some(node) = curr.take() {
            *curr = node.next;
        }
    }

    fn reverse(&mut self) {
        let mut prev = None;
        let mut curr = self.head.take();

        while let Some(mut node) = curr {
            curr = node.next;
            node.next = prev;
            prev = Some(node);
        }

        self.head = prev;
    }

    fn print(&self) {
        let mut curr = &self.head;

        while let Some(node) = curr {
            print!("[{}] -> ", node.data);
            curr = &node.next;
        }

        println!("None");
    }
}
