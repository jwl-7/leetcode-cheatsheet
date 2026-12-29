import "fmt"


type ListNode[T comparable] struct {
    Data T
    Prev *ListNode[T]
    Next *ListNode[T]
}

type DoublyLinkedList[T comparable] struct {
    Head *ListNode[T]
}

func (l *DoublyLinkedList[T]) Append(data T) {
    newNode := &ListNode[T]{Data: data}

    if l.Head == nil {
        l.Head = newNode
        return
    }

    curr := l.Head

    for curr.Next != nil {
        curr = curr.Next
    }

    curr.Next = newNode
    newNode.Prev = curr
}

func (l *DoublyLinkedList[T]) Delete(data T) {
    curr := l.Head

    for curr != nil && curr.Data != data {
        curr = curr.Next
    }

    if curr == nil {
        return
    }

    if curr.Prev != nil {
        curr.Prev.Next = curr.Next
    } else {
        l.Head = curr.Next
    }

    if curr.Next != nil {
        curr.Next.Prev = curr.Prev
    }
}

func (l *DoublyLinkedList[T]) Reverse() {
    var prev *ListNode[T]
    curr := l.Head

    for curr != nil {
        nxt := curr.Next
        curr.Next = prev
        curr.Prev = nxt
        prev = curr
        curr = nxt
    }

    l.Head = prev
}

func (l *DoublyLinkedList[T]) String() string {
    output := ""

    for curr := l.Head; curr != nil; curr = curr.Next {
        output += fmt.Sprintf("[%v] <-> ", curr.Data)
    }

    return output + "nil"
}
