import './Navbar/Navbar.css'
import Link from "next/link";
import { Icons } from '@/lib/Icons'

export default function Navbar() {
  return (
    <nav className="navbar">
      <header>
        <div className="main">
          <div className="logo">
            <h2>Your App</h2>
          </div>
          <ul className="menu text">
            <li>
              <Link href="/pricing">Pricing</Link>
            </li>
            <li>
              <Link href="/demo">Demo</Link>
            </li>
            <li>
              <Link href="/faq">FAQ</Link>
            </li>
            <li>
              <Link href="/about">About</Link>
            </li>
          </ul>
        </div>
        <button className="sign-btn text">Sign in <Icons.ArrowRight size={18} /></button>
      </header>
    </nav>
  );
}
