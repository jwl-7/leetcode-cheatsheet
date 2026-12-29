import "container/heap"


type Item struct {
    criteria, num int
}

type MinHeap []Item

func (h MinHeap) Len() int           { return len(h) }
func (h MinHeap) Less(i, j int) bool { return h[i].criteria < h[j].criteria }
func (h MinHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *MinHeap) Push(x any)        { *h = append(*h, x.(Item)) }
func (h *MinHeap) Pop() any {
    last := (*h)[len(*h)-1]
    *h = (*h)[:len(*h)-1]
    return last
}

func fn(arr []int, k int) []int {
    h := &MinHeap{}

    for _, num := range arr {
        // TODO: logic to push onto heap according to problem's criteria
        heap.Push(h, Item{CRITERIA, num})

        if h.Len() > k {
            heap.Pop(h)
        }
    }

    ans := []int{}

    for _, item := range *h {
        ans = append(ans, item.num)
    }

    return ans
}
