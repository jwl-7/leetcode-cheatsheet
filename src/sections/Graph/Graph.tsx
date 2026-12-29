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

import DFSrecursivePY from '@code/python/graph/dfs_recursive.py?raw'
import DFSiterativePY from '@code/python/graph/dfs_iterative.py?raw'
import BFSPY from '@code/python/graph/bfs.py?raw'
import DijkstraPY from '@code/python/graph/dijkstra.py?raw'
import BellmanFordPY from '@code/python/graph/bellman_ford.py?raw'
import KahnPY from '@code/python/graph/kahn.py?raw'
import KruskalPY from '@code/python/graph/kruskal.py?raw'
import PrimPY from '@code/python/graph/prim.py?raw'

import DFSrecursiveJS from '@code/javascript/graph/dfs_recursive.js?raw'
import DFSiterativeJS from '@code/javascript/graph/dfs_iterative.js?raw'
import BFSJS from '@code/javascript/graph/bfs.js?raw'
import DijkstraJS from '@code/javascript/graph/dijkstra.js?raw'
import BellmanFordJS from '@code/javascript/graph/bellman_ford.js?raw'
import KahnJS from '@code/javascript/graph/kahn.js?raw'
import KruskalJS from '@code/javascript/graph/kruskal.js?raw'
import PrimJS from '@code/javascript/graph/prim.js?raw'

import DFSrecursiveJAVA from '@code/java/graph/dfs_recursive.java?raw'
import DFSiterativeJAVA from '@code/java/graph/dfs_iterative.java?raw'
import BFSJAVA from '@code/java/graph/bfs.java?raw'
import DijkstraJAVA from '@code/java/graph/dijkstra.java?raw'
import BellmanFordJAVA from '@code/java/graph/bellman_ford.java?raw'
import KahnJAVA from '@code/java/graph/kahn.java?raw'
import KruskalJAVA from '@code/java/graph/kruskal.java?raw'
import PrimJAVA from '@code/java/graph/prim.java?raw'

import DFSrecursiveCPP from '@code/cpp/graph/dfs_recursive.cpp?raw'
import DFSiterativeCPP from '@code/cpp/graph/dfs_iterative.cpp?raw'
import BFSCPP from '@code/cpp/graph/bfs.cpp?raw'
import DijkstraCPP from '@code/cpp/graph/dijkstra.cpp?raw'
import BellmanFordCPP from '@code/cpp/graph/bellman_ford.cpp?raw'
import KahnCPP from '@code/cpp/graph/kahn.cpp?raw'
import KruskalCPP from '@code/cpp/graph/kruskal.cpp?raw'
import PrimCPP from '@code/cpp/graph/prim.cpp?raw'

import DFSrecursiveRUBY from '@code/ruby/graph/dfs_recursive.rb?raw'
import DFSiterativeRUBY from '@code/ruby/graph/dfs_iterative.rb?raw'
import BFSRUBY from '@code/ruby/graph/bfs.rb?raw'
import DijkstraRUBY from '@code/ruby/graph/dijkstra.rb?raw'
import BellmanFordRUBY from '@code/ruby/graph/bellman_ford.rb?raw'
import KahnRUBY from '@code/ruby/graph/kahn.rb?raw'
import KruskalRUBY from '@code/ruby/graph/kruskal.rb?raw'
import PrimRUBY from '@code/ruby/graph/prim.rb?raw'

import DFSrecursiveLUA from '@code/lua/graph/dfs_recursive.lua?raw'
import DFSiterativeLUA from '@code/lua/graph/dfs_iterative.lua?raw'
import BFSLUA from '@code/lua/graph/bfs.lua?raw'
import DijkstraLUA from '@code/lua/graph/dijkstra.lua?raw'
import BellmanFordLUA from '@code/lua/graph/bellman_ford.lua?raw'
import KahnLUA from '@code/lua/graph/kahn.lua?raw'
import KruskalLUA from '@code/lua/graph/kruskal.lua?raw'
import PrimLUA from '@code/lua/graph/prim.lua?raw'

export default function Graph() {
    return (
        <div className={styles.container}>
            <h2 className={styles.sectionHeader}>Graph</h2>
            <section id="graph-dfs-recursive">
                <Tabs title="DFS (recursive)" visualization={graphDfsRecursive}>
                    <Tabs.Tab code={DFSrecursivePY} language="python" />
                    <Tabs.Tab code={DFSrecursiveJS} language="javascript" />
                    <Tabs.Tab code={DFSrecursiveJAVA} language="java" />
                    <Tabs.Tab code={DFSrecursiveCPP} language="cpp" />
                    <Tabs.Tab code={DFSrecursiveRUBY} language="ruby" />
                    <Tabs.Tab code={DFSrecursiveLUA} language="lua" />
                </Tabs>
            </section>
            <section id="graph-dfs-iterative">
                <Tabs title="DFS (iterative)" visualization={graphDfsIterative}>
                    <Tabs.Tab code={DFSiterativePY} language="python" />
                    <Tabs.Tab code={DFSiterativeJS} language="javascript" />
                    <Tabs.Tab code={DFSiterativeJAVA} language="java" />
                    <Tabs.Tab code={DFSiterativeCPP} language="cpp" />
                    <Tabs.Tab code={DFSiterativeRUBY} language="ruby" />
                    <Tabs.Tab code={DFSiterativeLUA} language="lua" />
                </Tabs>
            </section>
            <section id="graph-bfs">
                <Tabs title="BFS" visualization={graphBfs}>
                    <Tabs.Tab code={BFSPY} language="python" />
                    <Tabs.Tab code={BFSJS} language="javascript" />
                    <Tabs.Tab code={BFSJAVA} language="java" />
                    <Tabs.Tab code={BFSCPP} language="cpp" />
                    <Tabs.Tab code={BFSRUBY} language="ruby" />
                    <Tabs.Tab code={BFSLUA} language="lua" />
                </Tabs>
            </section>
            <section id="graph-dijkstra">
                <Tabs title="Dijkstra (shortest path)" visualization={dijkstra}>
                    <Tabs.Tab code={DijkstraPY} language="python" />
                    <Tabs.Tab code={DijkstraJS} language="javascript" />
                    <Tabs.Tab code={DijkstraJAVA} language="java" />
                    <Tabs.Tab code={DijkstraCPP} language="cpp" />
                    <Tabs.Tab code={DijkstraRUBY} language="ruby" />
                    <Tabs.Tab code={DijkstraLUA} language="lua" />
                </Tabs>
            </section>
            <section id="graph-bellman-ford">
                <Tabs title="Bellman-Ford (shortest path)" visualization={bellmanFord}>
                    <Tabs.Tab code={BellmanFordPY} language="python" />
                    <Tabs.Tab code={BellmanFordJS} language="javascript" />
                    <Tabs.Tab code={BellmanFordJAVA} language="java" />
                    <Tabs.Tab code={BellmanFordCPP} language="cpp" />
                    <Tabs.Tab code={BellmanFordRUBY} language="ruby" />
                    <Tabs.Tab code={BellmanFordLUA} language="lua" />
                </Tabs>
            </section>
            <section id="graph-kahn">
                <Tabs title="Kahn (topological sort)" visualization={kahn}>
                    <Tabs.Tab code={KahnPY} language="python" />
                    <Tabs.Tab code={KahnJS} language="javascript" />
                    <Tabs.Tab code={KahnJAVA} language="java" />
                    <Tabs.Tab code={KahnCPP} language="cpp" />
                    <Tabs.Tab code={KahnRUBY} language="ruby" />
                    <Tabs.Tab code={KahnLUA} language="lua" />
                </Tabs>
            </section>
            <section id="graph-kruskal">
                <Tabs title="Kruskal (mst)" visualization={kruskal}>
                    <Tabs.Tab code={KruskalPY} language="python" />
                    <Tabs.Tab code={KruskalJS} language="javascript" />
                    <Tabs.Tab code={KruskalJAVA} language="java" />
                    <Tabs.Tab code={KruskalCPP} language="cpp" />
                    <Tabs.Tab code={KruskalRUBY} language="ruby" />
                    <Tabs.Tab code={KruskalLUA} language="lua" />
                </Tabs>
            </section>
            <section id="graph-prim">
                <Tabs title="Prim (mst)" visualization={prim}>
                    <Tabs.Tab code={PrimPY} language="python" />
                    <Tabs.Tab code={PrimJS} language="javascript" />
                    <Tabs.Tab code={PrimJAVA} language="java" />
                    <Tabs.Tab code={PrimCPP} language="cpp" />
                    <Tabs.Tab code={PrimRUBY} language="ruby" />
                    <Tabs.Tab code={PrimLUA} language="lua" />
                </Tabs>
            </section>
        </div>
    )
}
