fn solve(matrix: &Vec<Vec<i32>>) {
    let c = matrix[0].len();

    let transpose: Vec<Vec<i32>> = (0..c)
        .map(|j| matrix.iter().map(|row| row[j]).collect())
        .collect();

    let rotate_left: Vec<Vec<i32>> = transpose.iter().rev().cloned().collect();

    let rotate_right: Vec<Vec<i32>> = transpose
        .iter()
        .map(|row| row.iter().rev().copied().collect())
        .collect();
}
