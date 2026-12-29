import "fmt"


type Array[T any] struct {
    data []T
}

func NewArray[T any](size int) *Array[T] {
    return &Array[T]{data: make([]T, size)}
}

func (a *Array[T]) Get(index int) T {
    return a.data[index]
}

func (a *Array[T]) Set(index int, value T) {
    a.data[index] = value
}

func (a *Array[T]) Len() int {
    return len(a.data)
}

func (a *Array[T]) String() string {
    return fmt.Sprint(a.data)
}
