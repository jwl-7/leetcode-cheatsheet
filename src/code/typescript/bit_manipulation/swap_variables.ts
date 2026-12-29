const swapVariables = (num1: number, num2: number): [number, number] => {
    num1 ^= num2
    num2 ^= num1
    num1 ^= num2
    return [num1, num2]
}
