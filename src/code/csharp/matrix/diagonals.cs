public void Fn(int[][] matrix)
{
    int r = matrix.Length;
    int c = matrix[0].Length;
    int size = Math.Min(r, c);

    int[] mainDiagonal = Enumerable.Range(0, size).Select(i => matrix[i][i]).ToArray();
    int[] antiDiagonal = Enumerable.Range(0, size).Select(i => matrix[i][c - 1 - i]).ToArray();
}
