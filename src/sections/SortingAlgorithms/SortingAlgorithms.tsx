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

import BogoSortPY from '@code/python/sorting_algorithms/bogo_sort.py?raw'
import BubbleSortPY from '@code/python/sorting_algorithms/bubble_sort.py?raw'
import BucketSortPY from '@code/python/sorting_algorithms/bucket_sort.py?raw'
import CountingSortPY from '@code/python/sorting_algorithms/counting_sort.py?raw'
import CubeSortPY from '@code/python/sorting_algorithms/cube_sort.py?raw'
import HeapSortPY from '@code/python/sorting_algorithms/heap_sort.py?raw'
import InsertionSortPY from '@code/python/sorting_algorithms/insertion_sort.py?raw'
import MergeSortPY from '@code/python/sorting_algorithms/merge_sort.py?raw'
import PancakeSortPY from '@code/python/sorting_algorithms/pancake_sort.py?raw'
import QuickSortPY from '@code/python/sorting_algorithms/quick_sort.py?raw'
import RadixSortPY from '@code/python/sorting_algorithms/radix_sort.py?raw'
import SelectionSortPY from '@code/python/sorting_algorithms/selection_sort.py?raw'
import ShellSortPY from '@code/python/sorting_algorithms/shell_sort.py?raw'
import SleepSortPY from '@code/python/sorting_algorithms/sleep_sort.py?raw'
import TimSortPY from '@code/python/sorting_algorithms/tim_sort.py?raw'

import BogoSortJS from '@code/javascript/sorting_algorithms/bogo_sort.js?raw'
import BubbleSortJS from '@code/javascript/sorting_algorithms/bubble_sort.js?raw'
import BucketSortJS from '@code/javascript/sorting_algorithms/bucket_sort.js?raw'
import CountingSortJS from '@code/javascript/sorting_algorithms/counting_sort.js?raw'
import CubeSortJS from '@code/javascript/sorting_algorithms/cube_sort.js?raw'
import HeapSortJS from '@code/javascript/sorting_algorithms/heap_sort.js?raw'
import InsertionSortJS from '@code/javascript/sorting_algorithms/insertion_sort.js?raw'
import MergeSortJS from '@code/javascript/sorting_algorithms/merge_sort.js?raw'
import PancakeSortJS from '@code/javascript/sorting_algorithms/pancake_sort.js?raw'
import QuickSortJS from '@code/javascript/sorting_algorithms/quick_sort.js?raw'
import RadixSortJS from '@code/javascript/sorting_algorithms/radix_sort.js?raw'
import SelectionSortJS from '@code/javascript/sorting_algorithms/selection_sort.js?raw'
import ShellSortJS from '@code/javascript/sorting_algorithms/shell_sort.js?raw'
import SleepSortJS from '@code/javascript/sorting_algorithms/sleep_sort.js?raw'
import TimSortJS from '@code/javascript/sorting_algorithms/tim_sort.js?raw'

import BogoSortJAVA from '@code/java/sorting_algorithms/bogo_sort.java?raw'
import BubbleSortJAVA from '@code/java/sorting_algorithms/bubble_sort.java?raw'
import BucketSortJAVA from '@code/java/sorting_algorithms/bucket_sort.java?raw'
import CountingSortJAVA from '@code/java/sorting_algorithms/counting_sort.java?raw'
import CubeSortJAVA from '@code/java/sorting_algorithms/cube_sort.java?raw'
import HeapSortJAVA from '@code/java/sorting_algorithms/heap_sort.java?raw'
import InsertionSortJAVA from '@code/java/sorting_algorithms/insertion_sort.java?raw'
import MergeSortJAVA from '@code/java/sorting_algorithms/merge_sort.java?raw'
import PancakeSortJAVA from '@code/java/sorting_algorithms/pancake_sort.java?raw'
import QuickSortJAVA from '@code/java/sorting_algorithms/quick_sort.java?raw'
import RadixSortJAVA from '@code/java/sorting_algorithms/radix_sort.java?raw'
import SelectionSortJAVA from '@code/java/sorting_algorithms/selection_sort.java?raw'
import ShellSortJAVA from '@code/java/sorting_algorithms/shell_sort.java?raw'
import SleepSortJAVA from '@code/java/sorting_algorithms/sleep_sort.java?raw'
import TimSortJAVA from '@code/java/sorting_algorithms/tim_sort.java?raw'

import BogoSortCPP from '@code/cpp/sorting_algorithms/bogo_sort.cpp?raw'
import BubbleSortCPP from '@code/cpp/sorting_algorithms/bubble_sort.cpp?raw'
import BucketSortCPP from '@code/cpp/sorting_algorithms/bucket_sort.cpp?raw'
import CountingSortCPP from '@code/cpp/sorting_algorithms/counting_sort.cpp?raw'
import CubeSortCPP from '@code/cpp/sorting_algorithms/cube_sort.cpp?raw'
import HeapSortCPP from '@code/cpp/sorting_algorithms/heap_sort.cpp?raw'
import InsertionSortCPP from '@code/cpp/sorting_algorithms/insertion_sort.cpp?raw'
import MergeSortCPP from '@code/cpp/sorting_algorithms/merge_sort.cpp?raw'
import PancakeSortCPP from '@code/cpp/sorting_algorithms/pancake_sort.cpp?raw'
import QuickSortCPP from '@code/cpp/sorting_algorithms/quick_sort.cpp?raw'
import RadixSortCPP from '@code/cpp/sorting_algorithms/radix_sort.cpp?raw'
import SelectionSortCPP from '@code/cpp/sorting_algorithms/selection_sort.cpp?raw'
import ShellSortCPP from '@code/cpp/sorting_algorithms/shell_sort.cpp?raw'
import SleepSortCPP from '@code/cpp/sorting_algorithms/sleep_sort.cpp?raw'
import TimSortCPP from '@code/cpp/sorting_algorithms/tim_sort.cpp?raw'

import BogoSortRUBY from '@code/ruby/sorting_algorithms/bogo_sort.rb?raw'
import BubbleSortRUBY from '@code/ruby/sorting_algorithms/bubble_sort.rb?raw'
import BucketSortRUBY from '@code/ruby/sorting_algorithms/bucket_sort.rb?raw'
import CountingSortRUBY from '@code/ruby/sorting_algorithms/counting_sort.rb?raw'
import CubeSortRUBY from '@code/ruby/sorting_algorithms/cube_sort.rb?raw'
import HeapSortRUBY from '@code/ruby/sorting_algorithms/heap_sort.rb?raw'
import InsertionSortRUBY from '@code/ruby/sorting_algorithms/insertion_sort.rb?raw'
import MergeSortRUBY from '@code/ruby/sorting_algorithms/merge_sort.rb?raw'
import PancakeSortRUBY from '@code/ruby/sorting_algorithms/pancake_sort.rb?raw'
import QuickSortRUBY from '@code/ruby/sorting_algorithms/quick_sort.rb?raw'
import RadixSortRUBY from '@code/ruby/sorting_algorithms/radix_sort.rb?raw'
import SelectionSortRUBY from '@code/ruby/sorting_algorithms/selection_sort.rb?raw'
import ShellSortRUBY from '@code/ruby/sorting_algorithms/shell_sort.rb?raw'
import SleepSortRUBY from '@code/ruby/sorting_algorithms/sleep_sort.rb?raw'
import TimSortRUBY from '@code/ruby/sorting_algorithms/tim_sort.rb?raw'

import BogoSortLUA from '@code/lua/sorting_algorithms/bogo_sort.lua?raw'
import BubbleSortLUA from '@code/lua/sorting_algorithms/bubble_sort.lua?raw'
import BucketSortLUA from '@code/lua/sorting_algorithms/bucket_sort.lua?raw'
import CountingSortLUA from '@code/lua/sorting_algorithms/counting_sort.lua?raw'
import CubeSortLUA from '@code/lua/sorting_algorithms/cube_sort.lua?raw'
import HeapSortLUA from '@code/lua/sorting_algorithms/heap_sort.lua?raw'
import InsertionSortLUA from '@code/lua/sorting_algorithms/insertion_sort.lua?raw'
import MergeSortLUA from '@code/lua/sorting_algorithms/merge_sort.lua?raw'
import PancakeSortLUA from '@code/lua/sorting_algorithms/pancake_sort.lua?raw'
import QuickSortLUA from '@code/lua/sorting_algorithms/quick_sort.lua?raw'
import RadixSortLUA from '@code/lua/sorting_algorithms/radix_sort.lua?raw'
import SelectionSortLUA from '@code/lua/sorting_algorithms/selection_sort.lua?raw'
import ShellSortLUA from '@code/lua/sorting_algorithms/shell_sort.lua?raw'
import SleepSortLUA from '@code/lua/sorting_algorithms/sleep_sort.lua?raw'
import TimSortLUA from '@code/lua/sorting_algorithms/tim_sort.lua?raw'

export default function Stack() {
    return (
        <div className={styles.container}>
            <h2 className={styles.sectionHeader}>Sorting Algorithms</h2>
            <section id="sort-bubble">
                <Tabs title="bubble sort" visualization={bubbleSort}>
                    <Tabs.Tab code={BubbleSortPY} language="python" />
                    <Tabs.Tab code={BubbleSortJS} language="javascript" />
                    <Tabs.Tab code={BubbleSortJAVA} language="java" />
                    <Tabs.Tab code={BubbleSortCPP} language="cpp" />
                    <Tabs.Tab code={BubbleSortRUBY} language="ruby" />
                    <Tabs.Tab code={BubbleSortLUA} language="lua" />
                </Tabs>
            </section>
            <section id="sort-selection">
                <Tabs title="selection sort" visualization={selectionSort}>
                    <Tabs.Tab code={SelectionSortPY} language="python" />
                    <Tabs.Tab code={SelectionSortJS} language="javascript" />
                    <Tabs.Tab code={SelectionSortJAVA} language="java" />
                    <Tabs.Tab code={SelectionSortCPP} language="cpp" />
                    <Tabs.Tab code={SelectionSortRUBY} language="ruby" />
                    <Tabs.Tab code={SelectionSortLUA} language="lua" />
                </Tabs>
            </section>
            <section id="sort-insertion">
                <Tabs title="insertion sort" visualization={insertionSort}>
                    <Tabs.Tab code={InsertionSortPY} language="python" />
                    <Tabs.Tab code={InsertionSortJS} language="javascript" />
                    <Tabs.Tab code={InsertionSortJAVA} language="java" />
                    <Tabs.Tab code={InsertionSortCPP} language="cpp" />
                    <Tabs.Tab code={InsertionSortRUBY} language="ruby" />
                    <Tabs.Tab code={InsertionSortLUA} language="lua" />
                </Tabs>
            </section>
            <section id="sort-shell">
                <Tabs title="shell sort" visualization={shellSort}>
                    <Tabs.Tab code={ShellSortPY} language="python" />
                    <Tabs.Tab code={ShellSortJS} language="javascript" />
                    <Tabs.Tab code={ShellSortJAVA} language="java" />
                    <Tabs.Tab code={ShellSortCPP} language="cpp" />
                    <Tabs.Tab code={ShellSortRUBY} language="ruby" />
                    <Tabs.Tab code={ShellSortLUA} language="lua" />
                </Tabs>
            </section>
            <section id="sort-merge">
                <Tabs title="merge sort" visualization={mergeSort}>
                    <Tabs.Tab code={MergeSortPY} language="python" />
                    <Tabs.Tab code={MergeSortJS} language="javascript" />
                    <Tabs.Tab code={MergeSortJAVA} language="java" />
                    <Tabs.Tab code={MergeSortCPP} language="cpp" />
                    <Tabs.Tab code={MergeSortRUBY} language="ruby" />
                    <Tabs.Tab code={MergeSortLUA} language="lua" />
                </Tabs>
            </section>
            <section id="sort-quick">
                <Tabs title="quick sort" visualization={quickSort}>
                    <Tabs.Tab code={QuickSortPY} language="python" />
                    <Tabs.Tab code={QuickSortJS} language="javascript" />
                    <Tabs.Tab code={QuickSortJAVA} language="java" />
                    <Tabs.Tab code={QuickSortCPP} language="cpp" />
                    <Tabs.Tab code={QuickSortRUBY} language="ruby" />
                    <Tabs.Tab code={QuickSortLUA} language="lua" />
                </Tabs>
            </section>
            <section id="sort-tim">
                <Tabs title="timsort" visualization={timSort}>
                    <Tabs.Tab code={TimSortPY} language="python" />
                    <Tabs.Tab code={TimSortJS} language="javascript" />
                    <Tabs.Tab code={TimSortJAVA} language="java" />
                    <Tabs.Tab code={TimSortCPP} language="cpp" />
                    <Tabs.Tab code={TimSortRUBY} language="ruby" />
                    <Tabs.Tab code={TimSortLUA} language="lua" />
                </Tabs>
            </section>
            <section id="sort-heap">
                <Tabs title="heap sort" visualization={heapSort}>
                    <Tabs.Tab code={HeapSortPY} language="python" />
                    <Tabs.Tab code={HeapSortJS} language="javascript" />
                    <Tabs.Tab code={HeapSortJAVA} language="java" />
                    <Tabs.Tab code={HeapSortCPP} language="cpp" />
                    <Tabs.Tab code={HeapSortRUBY} language="ruby" />
                    <Tabs.Tab code={HeapSortLUA} language="lua" />
                </Tabs>
            </section>
            <section id="sort-counting">
                <Tabs title="counting sort" visualization={countingSort}>
                    <Tabs.Tab code={CountingSortPY} language="python" />
                    <Tabs.Tab code={CountingSortJS} language="javascript" />
                    <Tabs.Tab code={CountingSortJAVA} language="java" />
                    <Tabs.Tab code={CountingSortCPP} language="cpp" />
                    <Tabs.Tab code={CountingSortRUBY} language="ruby" />
                    <Tabs.Tab code={CountingSortLUA} language="lua" />
                </Tabs>
            </section>
            <section id="sort-bucket">
                <Tabs title="bucket sort" visualization={bucketSort}>
                    <Tabs.Tab code={BucketSortPY} language="python" />
                    <Tabs.Tab code={BucketSortJS} language="javascript" />
                    <Tabs.Tab code={BucketSortJAVA} language="java" />
                    <Tabs.Tab code={BucketSortCPP} language="cpp" />
                    <Tabs.Tab code={BucketSortRUBY} language="ruby" />
                    <Tabs.Tab code={BucketSortLUA} language="lua" />
                </Tabs>
            </section>
            <section id="sort-radix">
                <Tabs title="radix sort" visualization={radixSort}>
                    <Tabs.Tab code={RadixSortPY} language="python" />
                    <Tabs.Tab code={RadixSortJS} language="javascript" />
                    <Tabs.Tab code={RadixSortJAVA} language="java" />
                    <Tabs.Tab code={RadixSortCPP} language="cpp" />
                    <Tabs.Tab code={RadixSortRUBY} language="ruby" />
                    <Tabs.Tab code={RadixSortLUA} language="lua" />
                </Tabs>
            </section>
            <section id="sort-cube">
                <Tabs title="cubesort" visualization={cubeSort}>
                    <Tabs.Tab code={CubeSortPY} language="python" />
                    <Tabs.Tab code={CubeSortJS} language="javascript" />
                    <Tabs.Tab code={CubeSortJAVA} language="java" />
                    <Tabs.Tab code={CubeSortCPP} language="cpp" />
                    <Tabs.Tab code={CubeSortRUBY} language="ruby" />
                    <Tabs.Tab code={CubeSortLUA} language="lua" />
                </Tabs>
            </section>
            <section id="sort-bogo">
                <Tabs title="bogo sort" visualization={bogoSort}>
                    <Tabs.Tab code={BogoSortPY} language="python" />
                    <Tabs.Tab code={BogoSortJS} language="javascript" />
                    <Tabs.Tab code={BogoSortJAVA} language="java" />
                    <Tabs.Tab code={BogoSortCPP} language="cpp" />
                    <Tabs.Tab code={BogoSortRUBY} language="ruby" />
                    <Tabs.Tab code={BogoSortLUA} language="lua" />
                </Tabs>
            </section>
            <section id="sort-pancake">
                <Tabs title="pancake sort" visualization={pancakeSort}>
                    <Tabs.Tab code={PancakeSortPY} language="python" />
                    <Tabs.Tab code={PancakeSortJS} language="javascript" />
                    <Tabs.Tab code={PancakeSortJAVA} language="java" />
                    <Tabs.Tab code={PancakeSortCPP} language="cpp" />
                    <Tabs.Tab code={PancakeSortRUBY} language="ruby" />
                    <Tabs.Tab code={PancakeSortLUA} language="lua" />
                </Tabs>
            </section>
            <section id="sort-sleep">
                <Tabs title="sleep sort" visualization={sleepSort}>
                    <Tabs.Tab code={SleepSortPY} language="python" />
                    <Tabs.Tab code={SleepSortJS} language="javascript" />
                    <Tabs.Tab code={SleepSortJAVA} language="java" />
                    <Tabs.Tab code={SleepSortCPP} language="cpp" />
                    <Tabs.Tab code={SleepSortRUBY} language="ruby" />
                    <Tabs.Tab code={SleepSortLUA} language="lua" />
                </Tabs>
            </section>
        </div>
    )
}
