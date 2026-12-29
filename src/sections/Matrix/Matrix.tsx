import styles from '@sections/section.module.sass'

import Tabs from '@components/Tabs/Tabs'

import { createCopy, diagonals, rotateTranspose } from '@/visualizations/matrix'

export default function Matrix() {
    return (
        <div className={styles.container}>
            <h2 className={styles.sectionHeader}>Matrix</h2>
            <section id="matrix-create-copy">
                <Tabs title="create / copy" snippet="matrix/create_copy" visualization={createCopy} />
            </section>
            <section id="matrix-diagonals">
                <Tabs title="diagonals / anti-diagonals" snippet="matrix/diagonals" visualization={diagonals} />
            </section>
            <section id="matrix-rotate-transpose">
                <Tabs title="rotate / transpose" snippet="matrix/rotate_transpose" visualization={rotateTranspose} />
            </section>
        </div>
    )
}
