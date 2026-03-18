import { useState } from 'react'

export default function Testimonials() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    e.target.reset()
  }

  return (
    <section className="background-section" style={{ backgroundImage: "url('/images/bg4.jpg')" }}>
      <div className="overlay">
        <h1 style={{ color: '#FFD700' }}>Testimonials & Your Feedback</h1>

        <div className="card">
          <h2>Share Your Thoughts</h2>
          <p style={{ textAlign: 'center', marginBottom: '40px', color: '#555', fontSize: '1.15rem' }}>
            We'd love to hear your experience with Building in Kenya. Your feedback helps us improve!
          </p>

          {!submitted ? (
            <form className="feedback-form" onSubmit={handleSubmit}>
              <input type="text" placeholder="Your Name (optional)" />
              <input type="email" placeholder="Your Email (optional)" />
              <textarea rows="7" placeholder="Your feedback, testimonial, or rating comments..." required></textarea>
              <button type="submit">Send Feedback</button>
            </form>
          ) : (
            <div className="thank-you">
              Thank you so much! Your input is incredibly valuable to us.
            </div>
          )}
        </div>
      </div>
    </section>
  )
}