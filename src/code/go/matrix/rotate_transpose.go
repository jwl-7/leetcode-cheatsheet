import "slices"


func fn(matrix [][]int) {
    r, c := len(matrix), len(matrix[0])
    transpose := make([][]int, c)
    rotateRight := make([][]int, c)

    for j := range c {
        transpose[j] = make([]int, r)

        for i := range r {
            transpose[j][i] = matrix[i][j]
        }

        rotateRight[j] = slices.Clone(transpose[j])
        slices.Reverse(rotateRight[j])
    }

    rotateLeft := slices.Clone(transpose)
    slices.Reverse(rotateLeft)
}
