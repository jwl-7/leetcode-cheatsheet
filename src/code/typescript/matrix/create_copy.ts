const fn = (matrix: number[][]) => {
    const r = matrix.length
    const c = matrix[0].length

    const createMatrix: number[][] = Array.from({ length: r }, () => new Array(c).fill(0))
    const copyMatrix = matrix.map(row => [...row])
}
