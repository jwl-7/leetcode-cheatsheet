const SIZE: usize = 100000;

struct HashMap<T> {
    bucket: Vec<Option<T>>,
}

impl<T> HashMap<T> {
    fn new() -> Self {
        Self { bucket: (0..SIZE).map(|_| None).collect() }
    }

    fn hash(key: usize) -> usize {
        key % SIZE
    }

    fn set(&mut self, key: usize, value: T) {
        self.bucket[Self::hash(key)] = Some(value);
    }

    fn get(&self, key: usize) -> Option<&T> {
        self.bucket[Self::hash(key)].as_ref()
    }

    fn delete(&mut self, key: usize) {
        self.bucket[Self::hash(key)] = None;
    }
}
