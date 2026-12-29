public class ListNode<T>
{
    public T Data;
    public ListNode<T> Prev;
    public ListNode<T> Next;

    public ListNode(T data)
    {
        Data = data;
    }

    public override string ToString()
    {
        return $"[{Data}]";
    }
}

public class DoublyLinkedList<T>
{
    public ListNode<T> Head;

    public void Append(T data)
    {
        ListNode<T> newNode = new(data);

        if (Head == null)
        {
            Head = newNode;
            return;
        }

        ListNode<T> curr = Head;

        while (curr.Next != null)
        {
            curr = curr.Next;
        }

        curr.Next = newNode;
        newNode.Prev = curr;
    }

    public void Delete(T data)
    {
        ListNode<T> curr = Head;

        while (curr != null && !curr.Data.Equals(data))
        {
            curr = curr.Next;
        }

        if (curr == null)
        {
            return;
        }

        if (curr.Prev != null)
        {
            curr.Prev.Next = curr.Next;
        }
        else
        {
            Head = curr.Next;
        }

        if (curr.Next != null)
        {
            curr.Next.Prev = curr.Prev;
        }
    }

    public void Reverse()
    {
        ListNode<T> curr = Head;
        ListNode<T> prev = null;

        while (curr != null)
        {
            ListNode<T> nxt = curr.Next;
            curr.Next = prev;
            curr.Prev = nxt;
            prev = curr;
            curr = nxt;
        }

        Head = prev;
    }

    public override string ToString()
    {
        List<string> nodes = new();

        for (ListNode<T> curr = Head; curr != null; curr = curr.Next)
        {
            nodes.Add(curr.ToString());
        }

        nodes.Add("null");
        return string.Join(" <-> ", nodes);
    }
}
