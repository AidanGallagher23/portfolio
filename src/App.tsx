import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { Layout } from './components/Layout'
import { sections } from './data/sections'
import { Home } from './pages/Home'
import { SectionPage } from './pages/SectionPage'
import { EntryPage } from './pages/EntryPage'
import { Contact } from './pages/Contact'
import { NotFound } from './pages/NotFound'

/** Reset scroll on route change (client-side routing keeps position otherwise). */
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => window.scrollTo(0, 0), [pathname])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />

          {/* Section + detail routes are generated from the registry —
              adding a section in src/data/sections.ts adds its routes. */}
          {sections.map((s) => (
            <Route key={s.id} path={s.path}>
              <Route index element={<SectionPage section={s} />} />
              <Route path=":entryId" element={<EntryPage section={s} />} />
            </Route>
          ))}

          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
