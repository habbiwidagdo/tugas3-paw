import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [reviews, setReviews] = useState([])
  const [inputText, setInputText] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchReviews()
  }, [])

  const fetchReviews = async () => {
    try {
      const response = await fetch('/api/reviews')
      const data = await response.json()
      setReviews(data.data)
    } catch (err) {
      console.error("Gagal ambil data:", err)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!inputText.trim()) return

    setLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/analyze-review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ review_text: inputText })
      })

      if (!response.ok) throw new Error('Gagal menganalisis')

      const result = await response.json()
      
      setReviews([result.data, ...reviews]) 
      setInputText('')
    } catch (err) {
      setError('Terjadi kesalahan saat menghubungi AI. Coba lagi.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <header>
        <h1>Product Review Analyzer</h1>
        <p>Powered by Hugging Face & Gemini AI</p>
      </header>

      {/* FORM INPUT */}
      <div className="card input-section">
        <form onSubmit={handleSubmit}>
          <textarea
            placeholder="Tulis ulasan produk di sini... (Contoh: Barangnya bagus tapi pengiriman lama)"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            disabled={loading}
            rows="4"
          />
          <button type="submit" disabled={loading || !inputText}>
            {loading ? 'Sedang Menganalisis...' : 'Analyze Review'}
          </button>
        </form>
        {error && <p className="error-msg">{error}</p>}
      </div>

      {/* HASIL REVIEW */}
      <div className="reviews-list">
        <h2>Riwayat Analisis ({reviews.length})</h2>
        
        {reviews.length === 0 && <p className="empty-state">Belum ada review.</p>}

        {reviews.map((review) => (
          <div key={review.id} className="review-card">
            <div className="review-header">
              <span className={`badge ${review.sentiment}`}>
                {review.sentiment || 'Neutral'}
              </span>
            </div>
            
            <p className="review-text">"{review.review_text}"</p>
            
            <div className="review-summary">
              <strong>✨ Key Points (Gemini):</strong>
              <div className="summary-content">
                {review.key_points}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App