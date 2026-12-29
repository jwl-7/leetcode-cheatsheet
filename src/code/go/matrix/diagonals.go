func fn(matrix [][]int) {
    r, c := len(matrix), len(matrix[0])
    mainDiagonal := []int{}
    antiDiagonal := []int{}

    for i := range min(r, c) {
        mainDiagonal = append(mainDiagonal, matrix[i][i])
        antiDiagonal = append(antiDiagonal, matrix[i][c-1-i])
    }
}
