import styles from '@sections/section.module.sass'

import Tabs from '@components/Tabs/Tabs'

import { fastAndSlowPointer, reverseLinkedList } from '@/visualizations/linkedList'

export default function LinkedList() {
    return (
        <div className={styles.container}>
            <h2 className={styles.sectionHeader}>Linked List</h2>
            <section id="linkedlist-fast-and-slow-pointer">
                <Tabs
                    title="fast and slow pointer"
                    snippet="linked_list/fast_and_slow_pointer"
                    visualization={fastAndSlowPointer}
                />
            </section>
            <section id="linkedlist-reverse">
                <Tabs
                    title="reverse linked list"
                    snippet="linked_list/reverse_linked_list"
                    visualization={reverseLinkedList}
                />
            </section>
        </div>
    )
}
