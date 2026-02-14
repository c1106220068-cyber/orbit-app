import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import JdDetector from './pages/JdDetector'
import OpdCompiler from './pages/OpdCompiler'
import DoubleBlind from './pages/DoubleBlind'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jd" element={<JdDetector />} />
        <Route path="/opd" element={<OpdCompiler />} />
        <Route path="/simulate" element={<DoubleBlind />} />
      </Routes>
    </Layout>
  )
}
