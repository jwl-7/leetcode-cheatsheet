fn solve(matrix: &Vec<Vec<i32>>) {
    let r = matrix.len();
    let c = matrix[0].len();
    let size = r.min(c);

    let main_diagonal: Vec<i32> = (0..size).map(|i| matrix[i][i]).collect();
    let anti_diagonal: Vec<i32> = (0..size).map(|i| matrix[i][c - 1 - i]).collect();
}
