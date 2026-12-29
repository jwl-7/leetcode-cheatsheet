import styles from '@sections/section.module.sass'

import Tabs from '@components/Tabs/Tabs'

import {
    checkPowerOfTwo,
    clearKthBit,
    countSetBits,
    dividePowerOfTwo,
    getRightmostBit,
    multiplyPowerOfTwo,
    setKthBit,
    swapVariables,
    testKthBit,
    toggleKthBit
} from '@/visualizations/bits'

export default function BitManipulation() {
    return (
        <div className={styles.container}>
            <h2 className={styles.sectionHeader}>Bit Manipulation</h2>
            <section id="bitmanipulation-test-kth-bit">
                <Tabs title="test kth-bit" snippet="bit_manipulation/test_kth_bit" visualization={testKthBit} />
            </section>
            <section id="bitmanipulation-set-kth-bit">
                <Tabs title="set kth bit" snippet="bit_manipulation/set_kth_bit" visualization={setKthBit} />
            </section>
            <section id="bitmanipulation-clear-kth-bit">
                <Tabs title="clear kth bit" snippet="bit_manipulation/clear_kth_bit" visualization={clearKthBit} />
            </section>
            <section id="bitmanipulation-toggle-kth-bit">
                <Tabs title="toggle kth bit" snippet="bit_manipulation/toggle_kth_bit" visualization={toggleKthBit} />
            </section>
            <section id="bitmanipulation-get-rightmost-bit">
                <Tabs
                    title="get rightmost bit"
                    snippet="bit_manipulation/get_rightmost_bit"
                    visualization={getRightmostBit}
                />
            </section>
            <section id="bitmanipulation-count-set-bits">
                <Tabs title="count set bits" snippet="bit_manipulation/count_set_bits" visualization={countSetBits} />
            </section>
            <section id="bitmanipulation-multiply-power-of-two">
                <Tabs
                    title="multiply by 2^k"
                    snippet="bit_manipulation/multiply_power_of_two"
                    visualization={multiplyPowerOfTwo}
                />
            </section>
            <section id="bitmanipulation-divide-power-of-two">
                <Tabs
                    title="divide by 2^k"
                    snippet="bit_manipulation/divide_power_of_two"
                    visualization={dividePowerOfTwo}
                />
            </section>
            <section id="bitmanipulation-check-power-of-two">
                <Tabs
                    title="check if number is power of 2"
                    snippet="bit_manipulation/check_power_of_two"
                    visualization={checkPowerOfTwo}
                />
            </section>
            <section id="bitmanipulation-swap-variables">
                <Tabs
                    title="swap two variables"
                    snippet="bit_manipulation/swap_variables"
                    visualization={swapVariables}
                />
            </section>
        </div>
    )
}
