export default function Mjengo() {
  return (
    <section className="background-section" style={{ backgroundImage: "url('/images/bg2.jpg')" }}>
      <div className="overlay">
        <h1 style={{ color: '#FFD700' }}>Mjengo Stories and Webinars</h1>

        <div className="card">
          <h2>Mjengo Stories and Webinars</h2>
          <div className="section-divider"></div>

          <p style={{ marginBottom: '20px', fontSize: '1.05rem' }}>Real stories from the ground — lessons learned during actual projects.</p>
          <p style={{ marginBottom: '20px', fontSize: '1.05rem' }}>Rose Muema – Registered Urban Planner shares planning insights.</p>
          <p style={{ marginBottom: '20px', fontSize: '1.05rem' }}>Eric Bengi of Egoli Estates talks developer realities.</p>
          <p style={{ marginBottom: '20px', fontSize: '1.05rem' }}>Online course trailer + Winning in a Pandemic series.</p>
          <p style={{ marginBottom: '40px', fontSize: '1.05rem' }}>Full webinars covering practical Kenya-specific topics.</p>

          <div className="mjengo-images">
            <img src="/images/mjengos1.JPG" alt="Construction site Kenya" />
            <img src="/images/mjengos2.jpg" alt="Building in progress" />
            <img src="/images/authors.jpg" alt="Urban development Kenya" />
            <img src="/images/authors2.jpg" alt="Mjengo site example" />
          </div>

          <div style={{ margin: '40px auto', maxWidth: '800px', textAlign: 'center' }}>
            <iframe width="100%" height="450" src="https://www.youtube.com/embed/rRcr30w3Y38" title="BUILDING IN KENYA | ONLINE COURSE TRAILER B" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
            <p style={{ marginTop: '15px', fontWeight: 'bold', color: '#001F3F' }}>BUILDING IN KENYA | ONLINE COURSE TRAILER B</p>
          </div>
        </div>
      </div>
    </section>
  )
}