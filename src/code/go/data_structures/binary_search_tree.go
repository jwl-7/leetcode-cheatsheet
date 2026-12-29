import (
    "cmp"
    "fmt"
)


type TreeNode[T cmp.Ordered] struct {
    Data  T
    Left  *TreeNode[T]
    Right *TreeNode[T]
}

type BinarySearchTree[T cmp.Ordered] struct {
    Root *TreeNode[T]
}

func (t *BinarySearchTree[T]) Insert(data T) {
    if t.Root == nil {
        t.Root = &TreeNode[T]{Data: data}
    } else {
        t.insertNode(t.Root, data)
    }
}

func (t *BinarySearchTree[T]) insertNode(node *TreeNode[T], data T) {
    if data < node.Data {
        if node.Left == nil {
            node.Left = &TreeNode[T]{Data: data}
        } else {
            t.insertNode(node.Left, data)
        }
    } else {
        if node.Right == nil {
            node.Right = &TreeNode[T]{Data: data}
        } else {
            t.insertNode(node.Right, data)
        }
    }
}

func (t *BinarySearchTree[T]) String() string {
    if t.Root == nil {
        return "Empty tree"
    }
    return t.printTree(t.Root, "", true)
}

func (t *BinarySearchTree[T]) printTree(node *TreeNode[T], prefix string, isLeft bool) string {
    if node == nil {
        return ""
    }

    branch, above, below := "┌── ", "    ", "│   "

    if isLeft {
        branch, above, below = "└── ", "│   ", "    "
    }

    result := t.printTree(node.Right, prefix+above, false)
    result += fmt.Sprintf("%s%s%v\n", prefix, branch, node.Data)
    result += t.printTree(node.Left, prefix+below, true)

    return result
}
