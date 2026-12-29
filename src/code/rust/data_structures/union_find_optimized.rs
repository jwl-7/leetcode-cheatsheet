use std::cmp::Ordering;
use std::collections::BTreeMap;


struct UnionFind {
    root: Vec<usize>,
    rank: Vec<usize>,
}

impl UnionFind {
    fn new(n: usize) -> Self {
        Self { root: (0..n).collect(), rank: vec![1; n] }
    }

    fn find(&self, a: usize) -> usize {
        if a == self.root[a] { a } else { self.find(self.root[a]) }
    }

    fn union(&mut self, a: usize, b: usize) {
        let root_a = self.find(a);
        let root_b = self.find(b);

        if root_a != root_b {
            match self.rank[root_a].cmp(&self.rank[root_b]) {
                Ordering::Less => self.root[root_a] = root_b,
                Ordering::Greater => self.root[root_b] = root_a,
                Ordering::Equal => {
                    self.root[root_b] = root_a;
                    self.rank[root_a] += 1;
                }
            }
        }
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
