import { Link } from 'react-router-dom'
import { footerNavigation } from '../../data/navigation.js'
import Logo from './Logo.jsx'

const copyrightYear = new Date().getFullYear()

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__main container">
        <div className="site-footer__brand">
          <Logo variant="reversed" />
          <p>
            Software development and digital technology, based in Malawi.
          </p>
        </div>

        {footerNavigation.map((group) => (
          <nav
            aria-label={`${group.title} footer links`}
            className="site-footer__group"
            key={group.title}
          >
            <h2>{group.title}</h2>
            <ul>
              {group.links.map((link) => (
                <li key={link.path}>
                  <Link to={link.path}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="site-footer__bottom">
        <div className="container">
          <p>© {copyrightYear} iNest Systems. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
