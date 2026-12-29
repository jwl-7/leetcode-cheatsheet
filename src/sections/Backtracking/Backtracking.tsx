import styles from '@sections/section.module.sass'

import Tabs from '@components/Tabs/Tabs'

import { backtracking } from '@/visualizations/backtracking'

export default function Backtracking() {
    return (
        <div className={styles.container}>
            <h2 className={styles.sectionHeader}>Backtracking</h2>
            <section id="backtracking-backtracking">
                <Tabs title="backtracking" snippet="backtracking/backtracking" visualization={backtracking} />
            </section>
        </div>
    )
}
