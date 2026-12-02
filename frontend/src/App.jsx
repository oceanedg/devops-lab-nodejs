import { useEffect, useState } from 'react'
import Header from './components/Header'

function App() {
  const [message, setMessage] = useState('')

  // Runs once, when the page opens: ask the backend for its message
  useEffect(() => {
    fetch('/api')
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
  }, [])

  return (
    <>
      <Header />
      <p>{message}</p>
    </>
  )
}

export default App
