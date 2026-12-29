public class TreeNode<T>
{
    public T Data;
    public TreeNode<T> Left;
    public TreeNode<T> Right;

    public TreeNode(T data)
    {
        Data = data;
    }
}

public class BinarySearchTree<T> where T : IComparable<T>
{
    public TreeNode<T> Root;

    public void Insert(T data)
    {
        if (Root == null)
        {
            Root = new TreeNode<T>(data);
        }
        else
        {
            InsertNode(Root, data);
        }
    }

    private void InsertNode(TreeNode<T> node, T data)
    {
        if (data.CompareTo(node.Data) < 0)
        {
            if (node.Left == null)
            {
                node.Left = new TreeNode<T>(data);
            }
            else
            {
                InsertNode(node.Left, data);
            }
        }
        else
        {
            if (node.Right == null)
            {
                node.Right = new TreeNode<T>(data);
            }
            else
            {
                InsertNode(node.Right, data);
            }
        }
    }

    public override string ToString()
    {
        return Root == null ? "Empty tree" : PrintTree(Root, "", true);
    }

    private string PrintTree(TreeNode<T> node, string prefix, bool isLeft)
    {
        if (node == null)
        {
            return "";
        }

        string result = "";
        result += PrintTree(node.Right, prefix + (isLeft ? "│   " : "    "), false);
        result += prefix + (isLeft ? "└── " : "┌── ") + node.Data + "\n";
        result += PrintTree(node.Left, prefix + (isLeft ? "    " : "│   "), true);

        return result;
    }
}
