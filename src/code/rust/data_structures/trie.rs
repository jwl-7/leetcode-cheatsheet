use std::collections::BTreeMap;


#[derive(Default)]
struct TrieNode {
    children: BTreeMap<char, TrieNode>,
    is_word: bool,
}

#[derive(Default)]
struct Trie {
    root: TrieNode,
}

impl Trie {
    fn build(&mut self, words: &[&str]) {
        for word in words {
            self.insert(word);
        }
    }

    fn insert(&mut self, word: &str) {
        let mut node = &mut self.root;

        for c in word.chars() {
            node = node.children.entry(c).or_default();
        }

        node.is_word = true;
    }

    fn search(&self, word: &str) -> bool {
        self.find_node(word).is_some_and(|node| node.is_word)
    }

    fn starts_with(&self, prefix: &str) -> bool {
        self.find_node(prefix).is_some()
    }

    fn find_node(&self, prefix: &str) -> Option<&TrieNode> {
        let mut node = &self.root;

        for c in prefix.chars() {
            node = node.children.get(&c)?;
        }

        Some(node)
    }

    fn collect_words(node: &TrieNode, prefix: &str) -> Vec<String> {
        let mut words = vec![];

        if node.is_word {
            words.push(prefix.to_string());
        }

        for (c, child_node) in &node.children {
            words.extend(Self::collect_words(child_node, &format!("{prefix}{c}")));
        }

        words
    }

    fn print(&self) {
        print!("Trie:\n{}", Self::print_trie(&self.root, ""));
    }

    fn print_trie(node: &TrieNode, prefix: &str) -> String {
        let mut output = String::new();

        for (i, (c, child_node)) in node.children.iter().enumerate() {
            let is_last = i == node.children.len() - 1;
            let (branch, indent) = if is_last { ("└── ", "    ") } else { ("├── ", "│   ") };
            let marker = if child_node.is_word { " (*)" } else { "" };
            output += &format!("{prefix}{branch}{c}{marker}\n");
            output += &Self::print_trie(child_node, &format!("{prefix}{indent}"));
        }

        output
    }
}
