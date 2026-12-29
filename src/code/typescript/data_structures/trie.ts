class TrieNode {
    children = new Map<string, TrieNode>()
    isWord = false
}

class Trie {
    root = new TrieNode()

    build(words: string[]): void {
        for (const word of words) {
            this.insert(word)
        }
    }

    insert(word: string): void {
        let node = this.root

        for (const char of word) {
            let child = node.children.get(char)

            if (!child) {
                child = new TrieNode()
                node.children.set(char, child)
            }

            node = child
        }

        node.isWord = true
    }

    search(word: string): boolean {
        return this.findNode(word)?.isWord ?? false
    }

    startsWith(prefix: string): boolean {
        return this.findNode(prefix) !== null
    }

    private findNode(prefix: string): TrieNode | null {
        let node = this.root

        for (const char of prefix) {
            const child = node.children.get(char)

            if (!child) {
                return null
            }

            node = child
        }

        return node
    }

    collectWords(node: TrieNode, prefix: string): string[] {
        const words: string[] = []

        if (node.isWord) {
            words.push(prefix)
        }

        for (const [char, childNode] of node.children) {
            words.push(...this.collectWords(childNode, prefix + char))
        }

        return words
    }

    toString(): string {
        return 'Trie:\n' + this.printTrie(this.root, '')
    }

    private printTrie(node: TrieNode, prefix: string): string {
        const children = [...node.children]
        let output = ''

        children.forEach(([char, childNode], i) => {
            const isLast = i === children.length - 1
            const marker = childNode.isWord ? ' (*)' : ''
            output += prefix + (isLast ? '└── ' : '├── ') + char + marker + '\n'
            output += this.printTrie(childNode, prefix + (isLast ? '    ' : '│   '))
        })

        return output
    }
}
