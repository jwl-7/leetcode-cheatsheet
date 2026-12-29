import "slices"


func fn(matrix [][]int) {
    r, c := len(matrix), len(matrix[0])
    createMatrix := make([][]int, r)
    copyMatrix := make([][]int, r)

    for i := range r {
        createMatrix[i] = make([]int, c)
        copyMatrix[i] = slices.Clone(matrix[i])
    }
}
