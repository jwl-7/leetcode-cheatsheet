use rand::seq::SliceRandom;


fn bogo_sort(arr: &mut [i32]) {
    let mut rng = rand::rng();

    while !arr.is_sorted() {
        arr.shuffle(&mut rng);
    }
}
