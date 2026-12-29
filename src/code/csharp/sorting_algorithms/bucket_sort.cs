public int[] BucketSort(int[] arr)
{
    int numBuckets = 10;
    int minNum = arr.Min();
    int maxNum = arr.Max();
    double bucketSize = Math.Max((maxNum - minNum) / (double)numBuckets, 1);
    List<int>[] buckets = new List<int>[numBuckets];

    for (int i = 0; i < numBuckets; i++)
    {
        buckets[i] = new List<int>();
    }

    foreach (int num in arr)
    {
        int index = Math.Min((int)((num - minNum) / bucketSize), numBuckets - 1);
        buckets[index].Add(num);
    }

    foreach (List<int> bucket in buckets)
    {
        bucket.Sort();
    }

    return buckets.SelectMany(bucket => bucket).ToArray();
}
