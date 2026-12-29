use std::sync::mpsc;
use std::thread;
use std::time::Duration;


fn sleep_sort(arr: &[u64]) -> Vec<u64> {
    let (sender, receiver) = mpsc::channel();

    for &num in arr {
        let sender = sender.clone();

        thread::spawn(move || {
            snorlax(num);
            sender.send(num).unwrap();
        });
    }

    drop(sender);
    receiver.iter().collect()
}

fn snorlax(ms: u64) {
    thread::sleep(Duration::from_millis(ms));
}
