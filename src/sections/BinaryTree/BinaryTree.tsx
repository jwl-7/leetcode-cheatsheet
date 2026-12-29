import styles from '@sections/section.module.sass'

import Tabs from '@components/Tabs/Tabs'

import { treeBfs, treeDfsIterative, treeDfsRecursive } from '@/visualizations/binaryTree'

export default function BinaryTree() {
    return (
        <div className={styles.container}>
            <h2 className={styles.sectionHeader}>Binary Tree</h2>
            <section id="tree-dfs-recursive">
                <Tabs title="DFS (recursive)" snippet="binary_tree/dfs_recursive" visualization={treeDfsRecursive} />
            </section>
            <section id="tree-dfs-iterative">
                <Tabs title="DFS (iterative)" snippet="binary_tree/dfs_iterative" visualization={treeDfsIterative} />
            </section>
            <section id="tree-bfs">
                <Tabs title="BFS" snippet="binary_tree/bfs" visualization={treeBfs} />
            </section>
        </div>
    )
}
