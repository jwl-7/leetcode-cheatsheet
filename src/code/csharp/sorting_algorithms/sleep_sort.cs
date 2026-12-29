using System.Collections.Concurrent;


public async Task<int[]> SleepSort(int[] arr)
{
    ConcurrentQueue<int> sortedArr = new();
    await Task.WhenAll(arr.Select(num => Snorlax(num, sortedArr)));
    return sortedArr.ToArray();
}

private async Task Snorlax(int num, ConcurrentQueue<int> sortedArr)
{
    await Task.Delay(num);
    sortedArr.Enqueue(num);
}
