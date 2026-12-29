use std::collections::BTreeMap;


struct UnionFind {
    root: Vec<usize>,
}

impl UnionFind {
    fn new(n: usize) -> Self {
        Self { root: (0..n).collect() }
    }

    fn find(&self, a: usize) -> usize {
        if a == self.root[a] { a } else { self.find(self.root[a]) }
    }

    fn union(&mut self, a: usize, b: usize) {
        let root_a = self.find(a);
        self.root[root_a] = self.find(b);
    }

    fn connected(&self, a: usize, b: usize) -> bool {
        self.find(a) == self.find(b)
    }

    fn print(&self) {
        let mut components: BTreeMap<usize, Vec<String>> = BTreeMap::new();

        for i in 0..self.root.len() {
            components.entry(self.find(i)).or_default().push(format!("({i})"));
        }

        for component in components.values() {
            println!("{}", component.join(" - "));
        }
    }
}
