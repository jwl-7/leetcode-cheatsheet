type TrieNode struct {
    children map[rune]*TrieNode
    isWord   bool
}

func NewTrieNode() *TrieNode {
    return &TrieNode{children: map[rune]*TrieNode{}}
}

type Trie struct {
    root *TrieNode
}

func NewTrie() *Trie {
    return &Trie{root: NewTrieNode()}
}

func (t *Trie) Build(words []string) {
    for _, word := range words {
        t.Insert(word)
    }
}

func (t *Trie) Insert(word string) {
    node := t.root

    for _, char := range word {
        if node.children[char] == nil {
            node.children[char] = NewTrieNode()
        }
        node = node.children[char]
    }

    node.isWord = true
}

func (t *Trie) Search(word string) bool {
    node := t.findNode(word)
    return node != nil && node.isWord
}

func (t *Trie) StartsWith(prefix string) bool {
    return t.findNode(prefix) != nil
}

func (t *Trie) findNode(prefix string) *TrieNode {
    node := t.root

    for _, char := range prefix {
        node = node.children[char]

        if node == nil {
            return nil
        }
    }

    return node
}

func (t *Trie) CollectWords(node *TrieNode, prefix string) []string {
    words := []string{}

    if node.isWord {
        words = append(words, prefix)
    }

    for char, childNode := range node.children {
        words = append(words, t.CollectWords(childNode, prefix+string(char))...)
    }

    return words
}

func (t *Trie) String() string {
    return "Trie:\n" + t.printTrie(t.root, "")
}

func (t *Trie) printTrie(node *TrieNode, prefix string) string {
    output := ""
    i := 0

    for char, childNode := range node.children {
        i++
        branch, indent := "├── ", "│   "

        if i == len(node.children) {
            branch, indent = "└── ", "    "
        }

        output += prefix + branch + string(char)

        if childNode.isWord {
            output += " (*)"
        }

        output += "\n" + t.printTrie(childNode, prefix+indent)
    }

    return output
}
