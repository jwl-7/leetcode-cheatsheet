import "fmt"


type ListNode[T comparable] struct {
    Data T
    Next *ListNode[T]
}

type LinkedList[T comparable] struct {
    Head *ListNode[T]
}

func (l *LinkedList[T]) Append(data T) {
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
}

func (l *LinkedList[T]) Delete(data T) {
    var prev *ListNode[T]
    curr := l.Head

    for curr != nil {
        if curr.Data == data {
            if prev != nil {
                prev.Next = curr.Next
            } else {
                l.Head = curr.Next
            }
            return
        }

        prev = curr
        curr = curr.Next
    }
}

func (l *LinkedList[T]) Reverse() {
    var prev *ListNode[T]
    curr := l.Head

    for curr != nil {
        nxt := curr.Next
        curr.Next = prev
        prev = curr
        curr = nxt
    }

    l.Head = prev
}

func (l *LinkedList[T]) String() string {
    output := ""

    for curr := l.Head; curr != nil; curr = curr.Next {
        output += fmt.Sprintf("[%v] -> ", curr.Data)
    }

    return output + "nil"
}
