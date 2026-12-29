public class ListNode<T>
{
    public T Data;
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

public class LinkedList<T>
{
    public ListNode<T> Head;

    public void Append(T data)
    {
        if (Head == null)
        {
            Head = new ListNode<T>(data);
            return;
        }

        ListNode<T> curr = Head;

        while (curr.Next != null)
        {
            curr = curr.Next;
        }

        curr.Next = new ListNode<T>(data);
    }

    public void Delete(T data)
    {
        ListNode<T> prev = null;
        ListNode<T> curr = Head;

        while (curr != null)
        {
            if (curr.Data.Equals(data))
            {
                if (prev != null)
                {
                    prev.Next = curr.Next;
                }
                else
                {
                    Head = curr.Next;
                }
                return;
            }

            prev = curr;
            curr = curr.Next;
        }
    }

    public void Reverse()
    {
        ListNode<T> prev = null;
        ListNode<T> curr = Head;

        while (curr != null)
        {
            ListNode<T> nxt = curr.Next;
            curr.Next = prev;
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
        return string.Join(" -> ", nodes);
    }
}
