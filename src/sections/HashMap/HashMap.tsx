import styles from '@sections/section.module.sass'

import Tabs from '@components/Tabs/Tabs'

import { hashMapSlidingWindow, numberOfSubarrays } from '@/visualizations/hashMap'

export default function HashMap() {
    return (
        <div className={styles.container}>
            <h2 className={styles.sectionHeader}>Hash Map</h2>
            <section id="hashmap-find-number-of-subarrays">
                <Tabs
                    title="find number of subarrays that fit an exact criteria"
                    snippet="hash_map/find_number_of_subarrays"
                    visualization={numberOfSubarrays}
                />
            </section>
            <section id="hashmap-sliding-window">
                <Tabs title="sliding window" snippet="hash_map/sliding_window" visualization={hashMapSlidingWindow} />
            </section>
        </div>
    )
}
