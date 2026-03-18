import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header>
      <div className="container">
        <img src="/images/logo.png" alt="Building in Kenya" className="logo" />
        <nav>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/authors">About Authors</Link></li>
            <li><Link to="/mjengo">Mjengo Stories</Link></li>
            <li><Link to="/buy">Where to Buy</Link></li>
            <li><Link to="/testimonials">Testimonials</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  )
}