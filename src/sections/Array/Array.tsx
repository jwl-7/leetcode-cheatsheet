import styles from '@sections/section.module.sass'

import Tabs from '@components/Tabs/Tabs'

import {
    prefixSum,
    slidingWindow,
    stringBuilding,
    twoPointersOneInput,
    twoPointersTwoInputs
} from '@/visualizations/array'

export default function Array() {
    return (
        <div className={styles.container}>
            <h2 className={styles.sectionHeader}>Array</h2>
            <section id="array-two-pointers-one-input">
                <Tabs
                    title="two pointers: one input, opposite ends"
                    snippet="array/two_pointers_one_input"
                    visualization={twoPointersOneInput}
                />
            </section>
            <section id="array-two-pointers-two-inputs">
                <Tabs
                    title="two pointers: two inputs, exhaust both"
                    snippet="array/two_pointers_two_inputs"
                    visualization={twoPointersTwoInputs}
                />
            </section>
            <section id="array-sliding-window">
                <Tabs title="sliding window" snippet="array/sliding_window" visualization={slidingWindow} />
            </section>
            <section id="array-prefix-sum">
                <Tabs title="prefix sum" snippet="array/prefix_sum" visualization={prefixSum} />
            </section>
            <section id="array-string-building">
                <Tabs
                    title="efficient string building"
                    snippet="array/string_building"
                    visualization={stringBuilding}
                />
            </section>
        </div>
    )
}
