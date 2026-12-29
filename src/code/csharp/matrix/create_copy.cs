public void Fn(int[][] matrix)
{
    int r = matrix.Length;
    int c = matrix[0].Length;

    int[][] createMatrix = Enumerable.Range(0, r).Select(_ => new int[c]).ToArray();
    int[][] copyMatrix = matrix.Select(row => row.ToArray()).ToArray();
}
