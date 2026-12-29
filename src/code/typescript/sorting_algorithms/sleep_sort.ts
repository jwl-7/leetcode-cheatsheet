const sleepSort = async (arr: number[]): Promise<number[]> => {
    const sortedArr: number[] = []

    await Promise.all(arr.map(async num => {
        await snorlax(num)
        sortedArr.push(num)
    }))

    return sortedArr
}

const snorlax = (ms: number): Promise<void> => {
    return new Promise(resolve => setTimeout(resolve, ms))
}
