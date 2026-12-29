import '@styles/styles.sass'

import React from 'react'
import { LanguageProvider } from '@components/Language/LanguageProvider'
import { SidebarProvider } from '@components/Sidebar/SidebarProvider'

import Aurora from '@components/Aurora/Aurora'
import Appbar from '@/components/AppBar/AppBar'
import Content from '@components/Content/Content'

import { useLiteEffects } from '@hooks/useLiteEffects'

export default function App() {
    useLiteEffects()

    return (
        <React.StrictMode>
            <SidebarProvider>
                <LanguageProvider>
                    <div className="App">
                        <Aurora />
                        <Appbar />
                        <Content />
                    </div>
                </LanguageProvider>
            </SidebarProvider>
        </React.StrictMode>
    )
}
