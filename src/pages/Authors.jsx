export default function Authors() {
  return (
    <section className="background-section" style={{ backgroundImage: "url('/images/authors3.jpg')" }}>
      <div className="overlay">
        <h1 style={{ color: '#FFD700' }}>About the Authors</h1>

        <div className="card">
          <h2>About the Authors</h2>
          <div className="section-divider"></div>

          <div className="content-grid">
            <div className="content-square">
              <p>22 years combined experience in Kenya's building industry as architect and urban planner.</p>
            </div>
            <div className="content-square">
              <p>Worked with every type of developer — individuals, families, corporates, first-timers and serial developers.</p>
            </div>
            <div className="content-square">
              <p>Observed the same costly knowledge gaps again and again — many lessons learned the hard way.</p>
            </div>
            <div className="content-square">
              <p>Created "Building in Kenya" to close those gaps and provide a clear, practical guide for every stage of development.</p>
            </div>
          </div>

          <p style={{ textAlign: 'center', fontStyle: 'italic', marginTop: '40px', color: '#555' }}>
            Written in honour of developers who turn ideas into reality, and the people who live, work and find pride in those buildings.
          </p>

          <div style={{ marginTop: '50px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '40px' }}>
            <div style={{ textAlign: 'center' }}>
              <img src="/images/author-1.jpg" alt="Emma Miloyo" style={{ width: '100%', maxWidth: '280px', borderRadius: '12px' }} />
              <p style={{ marginTop: '15px', fontWeight: 'bold', color: '#001F3F' }}>Emma Miloyo – Architect</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <img src="/images/author-2.jpg" alt="Robyn T. Emerson" style={{ width: '100%', maxWidth: '280px', borderRadius: '12px' }} />
              <p style={{ marginTop: '15px', fontWeight: 'bold', color: '#001F3F' }}>Robyn T. Emerson – Urban Planner</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}