import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import NavBar from './components/NavBar'
import HomePage from './pages/HomePage'
import ProductsPage from './pages/ProductsPage'
import BatchesPage from './pages/BatchesPage'
import MarkdownsPage from './pages/MarkdownsPage'
import SalesPage from './pages/SalesPage'

function App() {
  return (
    <BrowserRouter>
      <Header />
      <NavBar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/batches" element={<BatchesPage />} />
          <Route path="/markdowns" element={<MarkdownsPage />} />
          <Route path="/sales" element={<SalesPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
