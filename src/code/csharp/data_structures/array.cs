public class FixedArray<T>
{
    private readonly T[] data;

    public FixedArray(int size)
    {
        data = new T[size];
    }

    public int Length => data.Length;

    public T this[int index]
    {
        get => data[index];
        set => data[index] = value;
    }

    public override string ToString()
    {
        return $"[{string.Join(", ", data)}]";
    }
}
