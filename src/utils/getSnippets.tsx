import { Language, LANGUAGES } from '@components/Language/LanguageProvider'

export interface Snippet {
    language: Language
    code: string
}

const files = import.meta.glob<string>('/src/code/*/*/*', { query: '?raw', import: 'default', eager: true })

// by language/topic/name, without the extension
const codeByPath = Object.fromEntries(
    Object.entries(files).map(([path, code]) => [path.replace(/^\/src\/code\/|\.\w+$/g, ''), code])
)

// the same snippet in every language that has it, e.g. 'heap/find_top_k_elements'
export default function getSnippets(name: string): Snippet[] {
    return LANGUAGES.flatMap(language => {
        const code = codeByPath[`${language}/${name}`]
        return code === undefined ? [] : [{ language, code }]
    })
}
