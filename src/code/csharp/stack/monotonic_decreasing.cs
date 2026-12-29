public int Fn(int[] arr)
{
    Stack<int> stack = new();
    int ans = 0;

    foreach (int num in arr)
    {
        while (stack.Count > 0 && stack.Peek() < num)
        {
            // TODO: logic
            stack.Pop();
        }
        stack.Push(num);
    }

    return ans;
}
