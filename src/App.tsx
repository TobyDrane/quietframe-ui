import { Dashboard } from './examples/dashboard'
import { ThemeProvider } from './components/theme/theme-provider'
import { ThemeToggle } from './components/theme/theme-toggle'
import './styles/quietframe.css'

function App() {
  return (
    <ThemeProvider defaultTheme="system">
      <div className="min-h-screen bg-canvas p-5 lg:p-9">
        <div className="mx-auto mb-3 flex max-w-[1440px] items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-subtle">Quietframe UI</p>
            <p className="mt-0.5 text-[12px] text-muted">Dashboard example</p>
          </div>
          <ThemeToggle />
        </div>
        <Dashboard className="mx-auto h-[870px] max-w-[1440px]" />
      </div>
    </ThemeProvider>
  )
}

export default App
