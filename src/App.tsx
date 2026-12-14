import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Resume from './pages/Resume'
import Consulting from './pages/Consulting'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="resume" element={<Resume />} />
        <Route path="consulting" element={<Consulting />} />
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  )
}
