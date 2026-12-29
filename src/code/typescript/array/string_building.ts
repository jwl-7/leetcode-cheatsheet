const fn = (strs: string[]): string => {
    const ans: string[] = []

    for (const char of strs) {
        ans.push(char)
    }

    return ans.join('')
}
