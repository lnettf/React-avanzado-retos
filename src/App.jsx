import { Routes, Route } from 'react-router'
import Home from './pages/Home'
import ErrorBoundaryPage from './pages/challenges/error-boundary'
import I18nPage from './pages/challenges/i18n'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/retos/error-boundary" element={<ErrorBoundaryPage />} />
      <Route path="/retos/i18n" element={<I18nPage />} />
    </Routes>
  )
}

export default App
