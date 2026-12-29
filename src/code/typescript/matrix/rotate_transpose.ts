const fn = (matrix: number[][]) => {
    const transpose = matrix[0].map((_, j) => matrix.map(row => row[j]))
    const rotateLeft = [...transpose].reverse()
    const rotateRight = transpose.map(row => [...row].reverse())
}
