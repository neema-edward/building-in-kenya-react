import BookCover from '../components/BookCover'

export default function Home() {
  return (
    <section className="background-section" style={{ backgroundImage: "url('/images/bg1.jpg')" }}>
      <div className="overlay">
        <h1 style={{ color: '#FFD700' }}>Building in Kenya</h1>
        <p style={{ textAlign: 'center', fontSize: '1.25rem', maxWidth: '900px', margin: '20px auto 50px', color: 'white' }}>
          A real estate developers' toolkit – Second Edition
        </p>

        <div className="card">
          <h2>About the Book</h2>
          <div className="section-divider"></div>

          <BookCover />

          <div className="content-grid">
            <div className="content-square">
              <p>This toolkit is designed to be useful to the person or family with a plot of land thinking about development, to the seasoned developer and everyone in between.</p>
            </div>
            <div className="content-square">
              <p>We have included information on the process, procedures and professionals that make the stages of real estate development understandable — from conceptualisation to property management.</p>
            </div>
            <div className="content-square">
              <p>Real estate is expensive. This book helps identify risks, offers strategies, checklists and worksheets to minimise them, and explains Kenyan market costs and processes.</p>
            </div>
            <div className="content-square">
              <p>Based on interviews with developers and experts. Read it at least three times when the idea emerges — plan early to maximise return on investment.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}