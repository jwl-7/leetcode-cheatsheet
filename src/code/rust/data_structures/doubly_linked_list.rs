use std::cell::RefCell;
use std::fmt::Display;
use std::rc::{Rc, Weak};


type Link<T> = Option<Rc<RefCell<ListNode<T>>>>;

struct ListNode<T> {
    data: T,
    prev: Option<Weak<RefCell<ListNode<T>>>>,
    next: Link<T>,
}

struct DoublyLinkedList<T> {
    head: Link<T>,
}

impl<T: PartialEq + Display> DoublyLinkedList<T> {
    fn new() -> Self {
        Self { head: None }
    }

    fn append(&mut self, data: T) {
        let new_node = Rc::new(RefCell::new(ListNode { data, prev: None, next: None }));

        let Some(mut curr) = self.head.clone() else {
            self.head = Some(new_node);
            return;
        };

        while let Some(next) = Self::next(&curr) {
            curr = next;
        }

        new_node.borrow_mut().prev = Some(Rc::downgrade(&curr));
        curr.borrow_mut().next = Some(new_node);
    }

    fn delete(&mut self, data: T) {
        let mut curr = self.head.clone();

        while let Some(node) = curr {
            if node.borrow().data == data {
                let prev = node.borrow_mut().prev.take();
                let next = node.borrow_mut().next.take();

                if let Some(next) = &next {
                    next.borrow_mut().prev = prev.clone();
                }

                match prev.and_then(|prev| prev.upgrade()) {
                    Some(prev) => prev.borrow_mut().next = next,
                    None => self.head = next,
                }
                return;
            }

            curr = Self::next(&node);
        }
    }

    fn reverse(&mut self) {
        let mut prev = None;
        let mut curr = self.head.take();

        while let Some(node) = curr {
            let next = node.borrow_mut().next.take();
            node.borrow_mut().prev = next.as_ref().map(Rc::downgrade);
            node.borrow_mut().next = prev;
            prev = Some(node);
            curr = next;
        }

        self.head = prev;
    }

    fn next(node: &Rc<RefCell<ListNode<T>>>) -> Link<T> {
        node.borrow().next.clone()
    }

    fn print(&self) {
        let mut curr = self.head.clone();

        while let Some(node) = curr {
            print!("[{}] <-> ", node.borrow().data);
            curr = Self::next(&node);
        }

        println!("None");
    }
}
