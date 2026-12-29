public class TrieNode
{
    public Dictionary<char, TrieNode> Children = new();
    public bool IsWord;
}

public class Trie
{
    public TrieNode Root = new();

    public void Build(string[] words)
    {
        foreach (string word in words)
        {
            Insert(word);
        }
    }

    public void Insert(string word)
    {
        TrieNode node = Root;

        foreach (char c in word)
        {
            node.Children.TryAdd(c, new TrieNode());
            node = node.Children[c];
        }

        node.IsWord = true;
    }

    public bool Search(string word)
    {
        TrieNode node = FindNode(word);
        return node != null && node.IsWord;
    }

    public bool StartsWith(string prefix)
    {
        return FindNode(prefix) != null;
    }

    private TrieNode FindNode(string prefix)
    {
        TrieNode node = Root;

        foreach (char c in prefix)
        {
            if (!node.Children.TryGetValue(c, out node))
            {
                return null;
            }
        }

        return node;
    }

    public List<string> CollectWords(TrieNode node, string prefix)
    {
        List<string> words = new();

        if (node.IsWord)
        {
            words.Add(prefix);
        }

        foreach (var (c, childNode) in node.Children)
        {
            words.AddRange(CollectWords(childNode, prefix + c));
        }

        return words;
    }

    public override string ToString()
    {
        return "Trie:\n" + PrintTrie(Root, "");
    }

    private string PrintTrie(TrieNode node, string prefix)
    {
        string output = "";
        int i = 0;

        foreach (var (c, childNode) in node.Children)
        {
            bool isLast = ++i == node.Children.Count;
            string marker = childNode.IsWord ? " (*)" : "";
            output += prefix + (isLast ? "└── " : "├── ") + c + marker + "\n";
            output += PrintTrie(childNode, prefix + (isLast ? "    " : "│   "));
        }

        return output;
    }
}
