import styles from '@sections/section.module.sass'

import Tabs from '@components/Tabs/Tabs'

import { topKElements } from '@/visualizations/heap'

export default function Heap() {
    return (
        <div className={styles.container}>
            <h2 className={styles.sectionHeader}>Heap</h2>
            <section id="heap-find-top-k-elements">
                <Tabs title="find top k elements" snippet="heap/find_top_k_elements" visualization={topKElements} />
            </section>
        </div>
    )
}
