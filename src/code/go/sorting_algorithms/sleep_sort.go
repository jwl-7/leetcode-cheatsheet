import "time"


func sleepSort(arr []int) []int {
    sortedArr := make([]int, 0, len(arr))
    ch := make(chan int)

    for _, num := range arr {
        go snorlax(num, ch)
    }

    for range arr {
        sortedArr = append(sortedArr, <-ch)
    }

    return sortedArr
}

func snorlax(num int, ch chan<- int) {
    time.Sleep(time.Duration(num) * time.Millisecond)
    ch <- num
}
