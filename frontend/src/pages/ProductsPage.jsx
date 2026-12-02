// src/pages/ProductsPage.jsx
import useProducts from '../hooks/useProducts'
import ProductRow from '../components/ProductRow'
import ProductForm from '../components/ProductForm'
import ErrorMessage from '../components/ErrorMessage'

export default function ProductsPage() {
  const { products, loading, error, reload, create, remove } = useProducts()

  if (loading) return <p>Loading products...</p>

  return (
    <section>
      <div className="title-row">
        <h2>Products</h2>
        <button onClick={reload}>Refresh</button>
      </div>
      <ErrorMessage message={error} />
      <ProductForm onCreate={create} />
      <table>
        <thead><tr><th>Name</th><th>Category</th><th>Barcode</th><th /></tr></thead>
        <tbody>
          {products.map((p) => (
            <ProductRow key={p._id} product={p} onDelete={remove} />
          ))}
        </tbody>
      </table>
    </section>
  )
}
