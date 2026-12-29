use std::collections::HashMap;


struct Graph {
    graph: HashMap<String, Vec<String>>,
}

impl Graph {
    fn new() -> Self {
        Self { graph: HashMap::new() }
    }

    fn add_vertex(&mut self, vertex: &str) {
        self.graph.entry(vertex.to_string()).or_default();
    }

    fn add_edge(&mut self, a: &str, b: &str) {
        self.graph.entry(a.to_string()).or_default().push(b.to_string());
        self.graph.entry(b.to_string()).or_default().push(a.to_string());
    }

    fn get_neighbors(&self, vertex: &str) -> &[String] {
        self.graph.get(vertex).map_or(&[], |neighbors| neighbors)
    }

    fn print(&self) {
        for (vertex, neighbors) in &self.graph {
            println!("{vertex} - {}", neighbors.join(" - "));
        }
    }
}
