import "slices"


func radixSort(arr []int) {
    maxVal := slices.Max(arr)

    for exp := 1; maxVal/exp > 0; exp *= 10 {
        countingSort(arr, exp)
    }
}

func countingSort(arr []int, exp int) {
    n := len(arr)
    output := make([]int, n)
    count := make([]int, 10)

    for _, num := range arr {
        count[num/exp%10]++
    }

    for i := 1; i < 10; i++ {
        count[i] += count[i-1]
    }

    for i := n - 1; i >= 0; i-- {
        digit := arr[i] / exp % 10
        output[count[digit]-1] = arr[i]
        count[digit]--
    }

    copy(arr, output)
}
