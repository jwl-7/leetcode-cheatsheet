public class HashMap<T>
{
    private const int Size = 100000;
    private readonly T[] bucket = new T[Size];

    private int Hash(int key)
    {
        return key % Size;
    }

    public void SetItem(int key, T value)
    {
        bucket[Hash(key)] = value;
    }

    public T GetItem(int key)
    {
        return bucket[Hash(key)];
    }

    public void DeleteItem(int key)
    {
        bucket[Hash(key)] = default;
    }
}
