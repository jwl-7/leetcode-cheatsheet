const fn = (matrix: number[][]) => {
    const r = matrix.length
    const c = matrix[0].length
    const size = Math.min(r, c)

    const mainDiagonal = Array.from({ length: size }, (_, i) => matrix[i][i])
    const antiDiagonal = Array.from({ length: size }, (_, i) => matrix[i][c - 1 - i])
}
