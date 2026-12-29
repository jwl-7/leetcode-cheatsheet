import styles from '@sections/section.module.sass'

import Tabs from '@components/Tabs/Tabs'

import {
    binarySearch,
    greedyMaximum,
    greedyMinimum,
    leftInsertion,
    rightInsertion
} from '@/visualizations/binarySearch'

export default function BinarySearch() {
    return (
        <div className={styles.container}>
            <h2 className={styles.sectionHeader}>Binary Search</h2>
            <section id="binarysearch-binary-search">
                <Tabs title="binary search" snippet="binary_search/binary_search" visualization={binarySearch} />
            </section>
            <section id="binarysearch-duplicate-elements-left-insertion">
                <Tabs
                    title="duplicate elements, left-most insertion point"
                    snippet="binary_search/duplicate_elements_left_insertion"
                    visualization={leftInsertion}
                />
            </section>
            <section id="binarysearch-duplicate-elements-right-insertion">
                <Tabs
                    title="duplicate elements, right-most insertion point"
                    snippet="binary_search/duplicate_elements_right_insertion"
                    visualization={rightInsertion}
                />
            </section>
            <section id="binarysearch-greedy-minimum">
                <Tabs title="greedy (minimum)" snippet="binary_search/greedy_minimum" visualization={greedyMinimum} />
            </section>
            <section id="binarysearch-greedy-maximum">
                <Tabs title="greedy (maximum)" snippet="binary_search/greedy_maximum" visualization={greedyMaximum} />
            </section>
        </div>
    )
}
