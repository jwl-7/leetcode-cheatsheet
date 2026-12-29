class TreeNode<T> {
    left: TreeNode<T> | null = null
    right: TreeNode<T> | null = null

    constructor(public data: T) {}
}

class BinarySearchTree<T> {
    root: TreeNode<T> | null = null

    insert(data: T): void {
        if (!this.root) {
            this.root = new TreeNode(data)
        } else {
            this.insertNode(this.root, data)
        }
    }

    private insertNode(node: TreeNode<T>, data: T): void {
        if (data < node.data) {
            if (!node.left) {
                node.left = new TreeNode(data)
            } else {
                this.insertNode(node.left, data)
            }
        } else {
            if (!node.right) {
                node.right = new TreeNode(data)
            } else {
                this.insertNode(node.right, data)
            }
        }
    }

    toString(): string {
        return this.root ? this.printTree(this.root, '', true) : 'Empty tree'
    }

    private printTree(node: TreeNode<T> | null, prefix: string, isLeft: boolean): string {
        if (!node) {
            return ''
        }

        let result = ''
        result += this.printTree(node.right, prefix + (isLeft ? '│   ' : '    '), false)
        result += prefix + (isLeft ? '└── ' : '┌── ') + node.data + '\n'
        result += this.printTree(node.left, prefix + (isLeft ? '    ' : '│   '), true)

        return result
    }
}
