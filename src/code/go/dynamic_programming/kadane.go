func kadane(arr []int) int {
    currSub := arr[0]
    maxSub := arr[0]

    for _, num := range arr[1:] {
        currSub = max(currSub+num, num)
        maxSub = max(maxSub, currSub)
    }

    return maxSub
}
