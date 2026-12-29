import "fmt"


type TreeNode[T any] struct {
    Data  T
    Left  *TreeNode[T]
    Right *TreeNode[T]
}

type BinaryTree[T any] struct {
    Root *TreeNode[T]
}

func (t *BinaryTree[T]) Insert(data T) {
    if t.Root == nil {
        t.Root = &TreeNode[T]{Data: data}
    } else {
        t.insertNode(t.Root, data)
    }
}

func (t *BinaryTree[T]) insertNode(node *TreeNode[T], data T) {
    if node.Left == nil {
        node.Left = &TreeNode[T]{Data: data}
    } else if node.Right == nil {
        node.Right = &TreeNode[T]{Data: data}
    } else {
        t.insertNode(node.Left, data)
    }
}

func (t *BinaryTree[T]) String() string {
    if t.Root == nil {
        return "Empty tree"
    }
    return t.printTree(t.Root, "", true)
}

func (t *BinaryTree[T]) printTree(node *TreeNode[T], prefix string, isLeft bool) string {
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
