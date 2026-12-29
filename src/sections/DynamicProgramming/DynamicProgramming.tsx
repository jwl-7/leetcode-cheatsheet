import styles from '@sections/section.module.sass'

import Tabs from '@components/Tabs/Tabs'

import { bottomUp, kadane, topDown } from '@/visualizations/dynamicProgramming'

export default function DynamicProgramming() {
    return (
        <div className={styles.container}>
            <h2 className={styles.sectionHeader}>Dynamic Programming</h2>
            <section id="dp-top-down">
                <Tabs title="DP top-down" snippet="dynamic_programming/top_down" visualization={topDown} />
            </section>
            <section id="dp-bottom-up">
                <Tabs title="DP bottom-up" snippet="dynamic_programming/bottom_up" visualization={bottomUp} />
            </section>
            <section id="dp-kadane">
                <Tabs title="Kadane (max-sum subarray)" snippet="dynamic_programming/kadane" visualization={kadane} />
            </section>
        </div>
    )
}
