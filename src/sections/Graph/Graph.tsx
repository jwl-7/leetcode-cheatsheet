import styles from '@sections/section.module.sass'

import Tabs from '@components/Tabs/Tabs'

import {
    bellmanFord,
    dijkstra,
    graphBfs,
    graphDfsIterative,
    graphDfsRecursive,
    kahn,
    kruskal,
    prim
} from '@/visualizations/graph'

export default function Graph() {
    return (
        <div className={styles.container}>
            <h2 className={styles.sectionHeader}>Graph</h2>
            <section id="graph-dfs-recursive">
                <Tabs title="DFS (recursive)" snippet="graph/dfs_recursive" visualization={graphDfsRecursive} />
            </section>
            <section id="graph-dfs-iterative">
                <Tabs title="DFS (iterative)" snippet="graph/dfs_iterative" visualization={graphDfsIterative} />
            </section>
            <section id="graph-bfs">
                <Tabs title="BFS" snippet="graph/bfs" visualization={graphBfs} />
            </section>
            <section id="graph-dijkstra">
                <Tabs title="Dijkstra (shortest path)" snippet="graph/dijkstra" visualization={dijkstra} />
            </section>
            <section id="graph-bellman-ford">
                <Tabs title="Bellman-Ford (shortest path)" snippet="graph/bellman_ford" visualization={bellmanFord} />
            </section>
            <section id="graph-kahn">
                <Tabs title="Kahn (topological sort)" snippet="graph/kahn" visualization={kahn} />
            </section>
            <section id="graph-kruskal">
                <Tabs title="Kruskal (mst)" snippet="graph/kruskal" visualization={kruskal} />
            </section>
            <section id="graph-prim">
                <Tabs title="Prim (mst)" snippet="graph/prim" visualization={prim} />
            </section>
        </div>
    )
}
