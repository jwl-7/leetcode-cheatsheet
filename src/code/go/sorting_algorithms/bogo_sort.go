import (
    "math/rand"
    "slices"
)


func bogoSort(arr []int) {
    for !slices.IsSorted(arr) {
        rand.Shuffle(len(arr), func(i, j int) {
            arr[i], arr[j] = arr[j], arr[i]
        })
    }
}
