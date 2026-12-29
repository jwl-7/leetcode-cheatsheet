import styles from '@sections/section.module.sass'

import Tabs from '@components/Tabs/Tabs'

import {
    array,
    binarySearchTree,
    binaryTree,
    doublyLinkedList,
    graph,
    hashMap,
    linkedList,
    trie,
    unionFind,
    unionFindOptimized
} from '@/visualizations/dataStructures'

import ArrayPY from '@code/python/data_structures/array.py?raw'
import BinaryTreePY from '@code/python/data_structures/binary_tree.py?raw'
import BinarySearchTreePY from '@code/python/data_structures/binary_search_tree.py?raw'
import LinkedListPY from '@code/python/data_structures/linked_list.py?raw'
import DoublyLinkedListPY from '@code/python/data_structures/doubly_linked_list.py?raw'
import GraphPY from '@code/python/data_structures/graph.py?raw'
import HashMapPY from '@code/python/data_structures/hash_map.py?raw'
import TriePY from '@code/python/data_structures/trie.py?raw'
import UnionFindPY from '@code/python/data_structures/union_find.py?raw'
import UnionFindOptimizedPY from '@code/python/data_structures/union_find_optimized.py?raw'

import ArrayJS from '@code/javascript/data_structures/array.js?raw'
import BinaryTreeJS from '@code/javascript/data_structures/binary_tree.js?raw'
import BinarySearchTreeJS from '@code/javascript/data_structures/binary_search_tree.js?raw'
import LinkedListJS from '@code/javascript/data_structures/linked_list.js?raw'
import DoublyLinkedListJS from '@code/javascript/data_structures/doubly_linked_list.js?raw'
import GraphJS from '@code/javascript/data_structures/graph.js?raw'
import HashMapJS from '@code/javascript/data_structures/hash_map.js?raw'
import TrieJS from '@code/javascript/data_structures/trie.js?raw'
import UnionFindJS from '@code/javascript/data_structures/union_find.js?raw'
import UnionFindOptimizedJS from '@code/javascript/data_structures/union_find_optimized.js?raw'

import ArrayJAVA from '@code/java/data_structures/array.java?raw'
import BinaryTreeJAVA from '@code/java/data_structures/binary_tree.java?raw'
import BinarySearchTreeJAVA from '@code/java/data_structures/binary_search_tree.java?raw'
import LinkedListJAVA from '@code/java/data_structures/linked_list.java?raw'
import DoublyLinkedListJAVA from '@code/java/data_structures/doubly_linked_list.java?raw'
import GraphJAVA from '@code/java/data_structures/graph.java?raw'
import HashMapJAVA from '@code/java/data_structures/hash_map.java?raw'
import TrieJAVA from '@code/java/data_structures/trie.java?raw'
import UnionFindJAVA from '@code/java/data_structures/union_find.java?raw'
import UnionFindOptimizedJAVA from '@code/java/data_structures/union_find_optimized.java?raw'

import ArrayCPP from '@code/cpp/data_structures/array.cpp?raw'
import BinaryTreeCPP from '@code/cpp/data_structures/binary_tree.cpp?raw'
import BinarySearchTreeCPP from '@code/cpp/data_structures/binary_search_tree.cpp?raw'
import LinkedListCPP from '@code/cpp/data_structures/linked_list.cpp?raw'
import DoublyLinkedListCPP from '@code/cpp/data_structures/doubly_linked_list.cpp?raw'
import GraphCPP from '@code/cpp/data_structures/graph.cpp?raw'
import HashMapCPP from '@code/cpp/data_structures/hash_map.cpp?raw'
import TrieCPP from '@code/cpp/data_structures/trie.cpp?raw'
import UnionFindCPP from '@code/cpp/data_structures/union_find.cpp?raw'
import UnionFindOptimizedCPP from '@code/cpp/data_structures/union_find_optimized.cpp?raw'

import ArrayRUBY from '@code/ruby/data_structures/array.rb?raw'
import BinaryTreeRUBY from '@code/ruby/data_structures/binary_tree.rb?raw'
import BinarySearchTreeRUBY from '@code/ruby/data_structures/binary_search_tree.rb?raw'
import LinkedListRUBY from '@code/ruby/data_structures/linked_list.rb?raw'
import DoublyLinkedListRUBY from '@code/ruby/data_structures/doubly_linked_list.rb?raw'
import GraphRUBY from '@code/ruby/data_structures/graph.rb?raw'
import HashMapRUBY from '@code/ruby/data_structures/hash_map.rb?raw'
import TrieRUBY from '@code/ruby/data_structures/trie.rb?raw'
import UnionFindRUBY from '@code/ruby/data_structures/union_find.rb?raw'
import UnionFindOptimizedRUBY from '@code/ruby/data_structures/union_find_optimized.rb?raw'

import ArrayLUA from '@code/lua/data_structures/array.lua?raw'
import BinaryTreeLUA from '@code/lua/data_structures/binary_tree.lua?raw'
import BinarySearchTreeLUA from '@code/lua/data_structures/binary_search_tree.lua?raw'
import LinkedListLUA from '@code/lua/data_structures/linked_list.lua?raw'
import DoublyLinkedListLUA from '@code/lua/data_structures/doubly_linked_list.lua?raw'
import GraphLUA from '@code/lua/data_structures/graph.lua?raw'
import HashMapLUA from '@code/lua/data_structures/hash_map.lua?raw'
import TrieLUA from '@code/lua/data_structures/trie.lua?raw'
import UnionFindLUA from '@code/lua/data_structures/union_find.lua?raw'
import UnionFindOptimizedLUA from '@code/lua/data_structures/union_find_optimized.lua?raw'

export default function DataStructures() {
    return (
        <div className={styles.container}>
            <h2 className={styles.sectionHeader}>Data Structures</h2>
            <section id="ds-array">
                <Tabs title="array" visualization={array}>
                    <Tabs.Tab code={ArrayPY} language="python" />
                    <Tabs.Tab code={ArrayJS} language="javascript" />
                    <Tabs.Tab code={ArrayJAVA} language="java" />
                    <Tabs.Tab code={ArrayCPP} language="cpp" />
                    <Tabs.Tab code={ArrayRUBY} language="ruby" />
                    <Tabs.Tab code={ArrayLUA} language="lua" />
                </Tabs>
            </section>
            <section id="ds-hash-map">
                <Tabs title="hash map" visualization={hashMap}>
                    <Tabs.Tab code={HashMapPY} language="python" />
                    <Tabs.Tab code={HashMapJS} language="javascript" />
                    <Tabs.Tab code={HashMapJAVA} language="java" />
                    <Tabs.Tab code={HashMapCPP} language="cpp" />
                    <Tabs.Tab code={HashMapRUBY} language="ruby" />
                    <Tabs.Tab code={HashMapLUA} language="lua" />
                </Tabs>
            </section>
            <section id="ds-linked-list">
                <Tabs title="linked list" visualization={linkedList}>
                    <Tabs.Tab code={LinkedListPY} language="python" />
                    <Tabs.Tab code={LinkedListJS} language="javascript" />
                    <Tabs.Tab code={LinkedListJAVA} language="java" />
                    <Tabs.Tab code={LinkedListCPP} language="cpp" />
                    <Tabs.Tab code={LinkedListRUBY} language="ruby" />
                    <Tabs.Tab code={LinkedListLUA} language="lua" />
                </Tabs>
            </section>
            <section id="ds-doubly-linked-list">
                <Tabs title="doubly linked list" visualization={doublyLinkedList}>
                    <Tabs.Tab code={DoublyLinkedListPY} language="python" />
                    <Tabs.Tab code={DoublyLinkedListJS} language="javascript" />
                    <Tabs.Tab code={DoublyLinkedListJAVA} language="java" />
                    <Tabs.Tab code={DoublyLinkedListCPP} language="cpp" />
                    <Tabs.Tab code={DoublyLinkedListRUBY} language="ruby" />
                    <Tabs.Tab code={DoublyLinkedListLUA} language="lua" />
                </Tabs>
            </section>
            <section id="ds-binary-tree">
                <Tabs title="binary tree" visualization={binaryTree}>
                    <Tabs.Tab code={BinaryTreePY} language="python" />
                    <Tabs.Tab code={BinaryTreeJS} language="javascript" />
                    <Tabs.Tab code={BinaryTreeJAVA} language="java" />
                    <Tabs.Tab code={BinaryTreeCPP} language="cpp" />
                    <Tabs.Tab code={BinaryTreeRUBY} language="ruby" />
                    <Tabs.Tab code={BinaryTreeLUA} language="lua" />
                </Tabs>
            </section>
            <section id="ds-binary-search-tree">
                <Tabs title="binary search tree" visualization={binarySearchTree}>
                    <Tabs.Tab code={BinarySearchTreePY} language="python" />
                    <Tabs.Tab code={BinarySearchTreeJS} language="javascript" />
                    <Tabs.Tab code={BinarySearchTreeJAVA} language="java" />
                    <Tabs.Tab code={BinarySearchTreeCPP} language="cpp" />
                    <Tabs.Tab code={BinarySearchTreeRUBY} language="ruby" />
                    <Tabs.Tab code={BinarySearchTreeLUA} language="lua" />
                </Tabs>
            </section>
            <section id="ds-graph">
                <Tabs title="graph" visualization={graph}>
                    <Tabs.Tab code={GraphPY} language="python" />
                    <Tabs.Tab code={GraphJS} language="javascript" />
                    <Tabs.Tab code={GraphJAVA} language="java" />
                    <Tabs.Tab code={GraphCPP} language="cpp" />
                    <Tabs.Tab code={GraphRUBY} language="ruby" />
                    <Tabs.Tab code={GraphLUA} language="lua" />
                </Tabs>
            </section>
            <section id="ds-union-find">
                <Tabs title="union find" visualization={unionFind}>
                    <Tabs.Tab code={UnionFindPY} language="python" />
                    <Tabs.Tab code={UnionFindJS} language="javascript" />
                    <Tabs.Tab code={UnionFindJAVA} language="java" />
                    <Tabs.Tab code={UnionFindCPP} language="cpp" />
                    <Tabs.Tab code={UnionFindRUBY} language="ruby" />
                    <Tabs.Tab code={UnionFindLUA} language="lua" />
                </Tabs>
            </section>
            <section id="ds-union-find-optimized">
                <Tabs title="union find optimized" visualization={unionFindOptimized}>
                    <Tabs.Tab code={UnionFindOptimizedPY} language="python" />
                    <Tabs.Tab code={UnionFindOptimizedJS} language="javascript" />
                    <Tabs.Tab code={UnionFindOptimizedJAVA} language="java" />
                    <Tabs.Tab code={UnionFindOptimizedCPP} language="cpp" />
                    <Tabs.Tab code={UnionFindOptimizedRUBY} language="ruby" />
                    <Tabs.Tab code={UnionFindOptimizedLUA} language="lua" />
                </Tabs>
            </section>
            <section id="ds-trie">
                <Tabs title="trie" visualization={trie}>
                    <Tabs.Tab code={TriePY} language="python" />
                    <Tabs.Tab code={TrieJS} language="javascript" />
                    <Tabs.Tab code={TrieJAVA} language="java" />
                    <Tabs.Tab code={TrieCPP} language="cpp" />
                    <Tabs.Tab code={TrieRUBY} language="ruby" />
                    <Tabs.Tab code={TrieLUA} language="lua" />
                </Tabs>
            </section>
        </div>
    )
}
