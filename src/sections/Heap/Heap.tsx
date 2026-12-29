import styles from '@sections/section.module.sass'

import Tabs from '@components/Tabs/Tabs'

import { topKElements } from '@/visualizations/heap'

import FindTopKElementsPY from '@code/python/heap/find_top_k_elements.py?raw'
import FindTopKElementsJS from '@code/javascript/heap/find_top_k_elements.js?raw'
import FindTopKElementsJAVA from '@code/java/heap/find_top_k_elements.java?raw'
import FindTopKElementsCPP from '@code/cpp/heap/find_top_k_elements.cpp?raw'
import FindTopKElementsRUBY from '@code/ruby/heap/find_top_k_elements.rb?raw'
import FindTopKElementsLUA from '@code/lua/heap/find_top_k_elements.lua?raw'

export default function Heap() {
    return (
        <div className={styles.container}>
            <h2 className={styles.sectionHeader}>Heap</h2>
            <section id="heap-find-top-k-elements">
                <Tabs title="find top k elements" visualization={topKElements}>
                    <Tabs.Tab code={FindTopKElementsPY} language="python" />
                    <Tabs.Tab code={FindTopKElementsJS} language="javascript" />
                    <Tabs.Tab code={FindTopKElementsJAVA} language="java" />
                    <Tabs.Tab code={FindTopKElementsCPP} language="cpp" />
                    <Tabs.Tab code={FindTopKElementsRUBY} language="ruby" />
                    <Tabs.Tab code={FindTopKElementsLUA} language="lua" />
                </Tabs>
            </section>
        </div>
    )
}
