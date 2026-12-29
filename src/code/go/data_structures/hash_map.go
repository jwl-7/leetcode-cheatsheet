const size = 100000

type HashMap[T any] struct {
    bucket [size]*T
}

func (h *HashMap[T]) hash(key int) int {
    return key % size
}

func (h *HashMap[T]) Set(key int, value T) {
    h.bucket[h.hash(key)] = &value
}

func (h *HashMap[T]) Get(key int) (value T, ok bool) {
    if item := h.bucket[h.hash(key)]; item != nil {
        return *item, true
    }
    return value, false
}

func (h *HashMap[T]) Delete(key int) {
    h.bucket[h.hash(key)] = nil
}
