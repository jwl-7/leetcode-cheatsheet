import styles from './Tabs.module.sass'

import { ComponentType, useMemo } from 'react'
import { Language, useLanguage } from '@components/Language/LanguageProvider'

import Code from '@components/Code/Code'
import CopyButton from '@components/CopyButton/CopyButton'
import Visualizer from '@components/Visualizer/Visualizer'
import { Visualization } from '@/visualizations/types'
import getSnippets from '@utils/getSnippets'

import SvgPython from '@icons/Python'
import SvgJavascript from '@/icons/Javascript'
import SvgCpp from '@icons/Cpp'
import SvgLua from '@icons/Lua'
import SvgJava from '@/icons/Java'
import SvgRuby from '@/icons/Ruby'
import SvgTypescript from '@icons/Typescript'
import SvgCsharp from '@icons/Csharp'
import SvgGo from '@icons/Go'
import SvgRust from '@icons/Rust'

interface TabsProps {
    title: string
    // topic and name of the files in src/code, without the language or extension
    snippet: string
    visualization?: Visualization
}

const LANGUAGE_ICONS: Record<Language, ComponentType> = {
    python: SvgPython,
    javascript: SvgJavascript,
    typescript: SvgTypescript,
    java: SvgJava,
    cpp: SvgCpp,
    csharp: SvgCsharp,
    go: SvgGo,
    rust: SvgRust,
    ruby: SvgRuby,
    lua: SvgLua
}

export default function Tabs({ title, snippet, visualization }: TabsProps) {
    const { selectedLanguage, setSelectedLanguage } = useLanguage()
    const tabs = useMemo(() => getSnippets(snippet), [snippet])
    const activeTab = tabs.find(tab => tab.language === selectedLanguage) ?? tabs[0]

    const handleCopy = () => navigator.clipboard.writeText(activeTab.code)

    const renderTabButtons = () => {
        return tabs.map(tab => {
            const LanguageIcon = LANGUAGE_ICONS[tab.language]
            const label = `view ${tab.language} code`

            return (
                <button
                    role="tab"
                    aria-label={label}
                    aria-selected={tab === activeTab}
                    className={styles.tabButton}
                    key={tab.language}
                    onClick={() => setSelectedLanguage(tab.language)}
                >
                    <LanguageIcon />
                </button>
            )
        })
    }

    return (
        <div role="tablist" className={styles.container}>
            <h3>{title}</h3>
            {visualization && <Visualizer visualization={visualization} />}
            <div className={styles.buttonContainer}>
                <div role="tablist" className={styles.tabButtonContainer}>
                    {renderTabButtons()}
                </div>
                <CopyButton onClick={handleCopy} />
            </div>
            <div role="tabpanel" className="tabs-content">
                <Code code={activeTab.code} language={activeTab.language} />
            </div>
        </div>
    )
}
