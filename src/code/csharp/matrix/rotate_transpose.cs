public void Fn(int[][] matrix)
{
    int c = matrix[0].Length;

    int[][] transpose = Enumerable.Range(0, c)
        .Select(j => matrix.Select(row => row[j]).ToArray())
        .ToArray();
    int[][] rotateLeft = Enumerable.Reverse(transpose).ToArray();
    int[][] rotateRight = transpose.Select(row => Enumerable.Reverse(row).ToArray()).ToArray();
}
