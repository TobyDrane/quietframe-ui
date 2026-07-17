import * as React from 'react'

import { AccountSettings } from './examples/account-settings'
import { AnalyticsDashboard } from './examples/analytics-dashboard'
import { ProductCatalog } from './examples/product-catalog'
import { PillButton, PillGroup } from './components/primitives/pill'
import { ThemeProvider } from './components/theme/theme-provider'
import { ThemeToggle } from './components/theme/theme-toggle'
import './styles/quietframe.css'

function App() {
  const [example, setExample] = React.useState<'analytics' | 'settings' | 'catalogue'>('analytics')

  return (
    <ThemeProvider defaultTheme="system">
      <div className="min-h-screen bg-canvas p-5 lg:p-9">
        <div className="mx-auto mb-4 flex max-w-[1440px] flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-subtle">Quietframe UI</p>
            <p className="mt-0.5 text-[12px] text-muted">Common website patterns built from the component library</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <PillGroup>
              <PillButton selected={example === 'analytics'} onClick={() => setExample('analytics')}>Analytics</PillButton>
              <PillButton selected={example === 'settings'} onClick={() => setExample('settings')}>Settings</PillButton>
              <PillButton selected={example === 'catalogue'} onClick={() => setExample('catalogue')}>Catalogue</PillButton>
            </PillGroup>
            <ThemeToggle />
          </div>
        </div>
        {example === 'analytics' ? <AnalyticsDashboard className="mx-auto h-[880px] max-w-[1440px]" /> : null}
        {example === 'settings' ? <AccountSettings className="mx-auto h-[880px] max-w-[1180px]" /> : null}
        {example === 'catalogue' ? <ProductCatalog className="mx-auto h-[880px] max-w-[1440px]" /> : null}
      </div>
    </ThemeProvider>
  )
}

export default App
