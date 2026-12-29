import styles from '@sections/section.module.sass'

import Tabs from '@components/Tabs/Tabs'

import { bucketSort } from '@/visualizations/bucketSort'
import {
    bogoSort,
    bubbleSort,
    countingSort,
    cubeSort,
    heapSort,
    insertionSort,
    mergeSort,
    pancakeSort,
    quickSort,
    radixSort,
    selectionSort,
    shellSort,
    sleepSort,
    timSort
} from '@/visualizations/sorting'

export default function Stack() {
    return (
        <div className={styles.container}>
            <h2 className={styles.sectionHeader}>Sorting Algorithms</h2>
            <section id="sort-bubble">
                <Tabs title="bubble sort" snippet="sorting_algorithms/bubble_sort" visualization={bubbleSort} />
            </section>
            <section id="sort-selection">
                <Tabs
                    title="selection sort"
                    snippet="sorting_algorithms/selection_sort"
                    visualization={selectionSort}
                />
            </section>
            <section id="sort-insertion">
                <Tabs
                    title="insertion sort"
                    snippet="sorting_algorithms/insertion_sort"
                    visualization={insertionSort}
                />
            </section>
            <section id="sort-shell">
                <Tabs title="shell sort" snippet="sorting_algorithms/shell_sort" visualization={shellSort} />
            </section>
            <section id="sort-merge">
                <Tabs title="merge sort" snippet="sorting_algorithms/merge_sort" visualization={mergeSort} />
            </section>
            <section id="sort-quick">
                <Tabs title="quick sort" snippet="sorting_algorithms/quick_sort" visualization={quickSort} />
            </section>
            <section id="sort-tim">
                <Tabs title="timsort" snippet="sorting_algorithms/tim_sort" visualization={timSort} />
            </section>
            <section id="sort-heap">
                <Tabs title="heap sort" snippet="sorting_algorithms/heap_sort" visualization={heapSort} />
            </section>
            <section id="sort-counting">
                <Tabs title="counting sort" snippet="sorting_algorithms/counting_sort" visualization={countingSort} />
            </section>
            <section id="sort-bucket">
                <Tabs title="bucket sort" snippet="sorting_algorithms/bucket_sort" visualization={bucketSort} />
            </section>
            <section id="sort-radix">
                <Tabs title="radix sort" snippet="sorting_algorithms/radix_sort" visualization={radixSort} />
            </section>
            <section id="sort-cube">
                <Tabs title="cubesort" snippet="sorting_algorithms/cube_sort" visualization={cubeSort} />
            </section>
            <section id="sort-bogo">
                <Tabs title="bogo sort" snippet="sorting_algorithms/bogo_sort" visualization={bogoSort} />
            </section>
            <section id="sort-pancake">
                <Tabs title="pancake sort" snippet="sorting_algorithms/pancake_sort" visualization={pancakeSort} />
            </section>
            <section id="sort-sleep">
                <Tabs title="sleep sort" snippet="sorting_algorithms/sleep_sort" visualization={sleepSort} />
            </section>
        </div>
    )
}
