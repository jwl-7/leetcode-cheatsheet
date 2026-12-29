import styles from '@sections/section.module.sass'

import Tabs from '@components/Tabs/Tabs'

import { monotonicDecreasing, monotonicIncreasing } from '@/visualizations/stack'

export default function Stack() {
    return (
        <div className={styles.container}>
            <h2 className={styles.sectionHeader}>Stack</h2>
            <section id="stack-monotonic-increasing">
                <Tabs
                    title="monotonic increasing stack"
                    snippet="stack/monotonic_increasing"
                    visualization={monotonicIncreasing}
                />
            </section>
            <section id="stack-monotonic-decreasing">
                <Tabs
                    title="monotonic decreasing stack"
                    snippet="stack/monotonic_decreasing"
                    visualization={monotonicDecreasing}
                />
            </section>
        </div>
    )
}
