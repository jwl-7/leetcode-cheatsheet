using System.Text;


public string Fn(char[] arr)
{
    StringBuilder sb = new();

    foreach (char c in arr)
    {
        sb.Append(c);
    }

    return sb.ToString();
}
