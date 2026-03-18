export default function Buy() {
  return (
    <section className="background-section" style={{ backgroundImage: "url('/images/bg3.jpg')" }}>
      <div className="overlay">
        <h1 style={{ color: '#FFD700' }}>Where to Buy</h1>

        <div className="card">
          <h2>Where to Buy</h2>
          <div className="section-divider"></div>

          <p style={{ marginBottom: '20px', fontSize: '1.15rem' }}>
            Amazon: <a href="https://www.amazon.com/BUILDING-KENYA-REAL-ESTATE-DEVELOPERS-ebook/dp/B0C1DDM6D3" target="_blank" rel="noopener noreferrer" style={{ color: '#001F3F', fontWeight: 'bold' }}>Buy on Amazon</a>
          </p>
          <p style={{ marginBottom: '20px', fontSize: '1.15rem' }}>
            Nuria Bookstore: <a href="https://nuriakenya.com/product/building-in-kenya-a-real-estate-developers-tool-kit-by-by-emma-miloyo-and-robyn-t-emerson/" target="_blank" rel="noopener noreferrer" style={{ color: '#001F3F', fontWeight: 'bold' }}>Nuria Bookstore</a>
          </p>
          <p style={{ marginBottom: '20px', fontSize: '1.15rem' }}>
            Bookstop: <a href="https://bookstop.co.ke/building-in-kenya.html" target="_blank" rel="noopener noreferrer" style={{ color: '#001F3F', fontWeight: 'bold' }}>Bookstop</a>
          </p>
          <p style={{ marginBottom: '20px', fontSize: '1.15rem' }}>
            Prestige: <a href="https://prestigebookshop.com/product/building-in-kenya/" target="_blank" rel="noopener noreferrer" style={{ color: '#001F3F', fontWeight: 'bold' }}>Prestige</a>
          </p>
          <p style={{ marginBottom: '40px', fontSize: '1.15rem' }}>
            Soma Nami Books: <a href="https://www.somanami.co.ke/product-page/building-in-kenya-by-emma-miliyo-androbyn-t-emerson" target="_blank" rel="noopener noreferrer" style={{ color: '#001F3F', fontWeight: 'bold' }}>Soma Nami Books</a>
          </p>

          <div style={{ textAlign: 'center' }}>
            <a href="https://forms.gle/ppXgukFybZ92ueTJ7" className="button" target="_blank" rel="noopener noreferrer">
              Pre-Order Now
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}