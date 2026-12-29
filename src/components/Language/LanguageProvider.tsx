import {
    createContext,
    useContext,
    useState,
    ReactNode,
    useEffect,
} from 'react'

// every language, in the order of the tabs
export const LANGUAGES = ['python', 'javascript', 'typescript', 'java', 'cpp', 'csharp', 'go', 'rust', 'ruby', 'lua'] as const

export type Language = typeof LANGUAGES[number]

interface LanguageContextType {
    selectedLanguage: Language
    setSelectedLanguage: (language: Language) => void
}

const LanguageContext = createContext<LanguageContextType | undefined>(
    undefined
)

interface LanguageProviderProps {
    children: ReactNode
}

export const LanguageProvider = ({ children }: LanguageProviderProps) => {
    const savedLanguage = localStorage.getItem('selectedLanguage')
    const initialLanguage = LANGUAGES.find(language => language === savedLanguage) ?? 'python'

    const [selectedLanguage, setSelectedLanguage] = useState<Language>(initialLanguage)

    useEffect(() => {
        localStorage.setItem('selectedLanguage', selectedLanguage)
    }, [selectedLanguage])

    return (
        <LanguageContext.Provider
            value={{ selectedLanguage, setSelectedLanguage }}
        >
            {children}
        </LanguageContext.Provider>
    )
}

export function useLanguage() {
    const context = useContext(LanguageContext)

    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider')
    }

    return context as LanguageContextType
}
