use std::fmt::Debug;


struct Array<T> {
    data: Vec<Option<T>>,
}

impl<T: Clone + Debug> Array<T> {
    fn new(size: usize) -> Self {
        Self { data: vec![None; size] }
    }

    fn get(&self, index: usize) -> Option<&T> {
        self.data[index].as_ref()
    }

    fn set(&mut self, index: usize, value: T) {
        self.data[index] = Some(value);
    }

    fn len(&self) -> usize {
        self.data.len()
    }

    fn print(&self) {
        println!("{:?}", self.data);
    }
}
