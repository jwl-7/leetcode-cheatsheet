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

export default function DataStructures() {
    return (
        <div className={styles.container}>
            <h2 className={styles.sectionHeader}>Data Structures</h2>
            <section id="ds-array">
                <Tabs title="array" snippet="data_structures/array" visualization={array} />
            </section>
            <section id="ds-hash-map">
                <Tabs title="hash map" snippet="data_structures/hash_map" visualization={hashMap} />
            </section>
            <section id="ds-linked-list">
                <Tabs title="linked list" snippet="data_structures/linked_list" visualization={linkedList} />
            </section>
            <section id="ds-doubly-linked-list">
                <Tabs
                    title="doubly linked list"
                    snippet="data_structures/doubly_linked_list"
                    visualization={doublyLinkedList}
                />
            </section>
            <section id="ds-binary-tree">
                <Tabs title="binary tree" snippet="data_structures/binary_tree" visualization={binaryTree} />
            </section>
            <section id="ds-binary-search-tree">
                <Tabs
                    title="binary search tree"
                    snippet="data_structures/binary_search_tree"
                    visualization={binarySearchTree}
                />
            </section>
            <section id="ds-graph">
                <Tabs title="graph" snippet="data_structures/graph" visualization={graph} />
            </section>
            <section id="ds-union-find">
                <Tabs title="union find" snippet="data_structures/union_find" visualization={unionFind} />
            </section>
            <section id="ds-union-find-optimized">
                <Tabs
                    title="union find optimized"
                    snippet="data_structures/union_find_optimized"
                    visualization={unionFindOptimized}
                />
            </section>
            <section id="ds-trie">
                <Tabs title="trie" snippet="data_structures/trie" visualization={trie} />
            </section>
        </div>
    )
}
