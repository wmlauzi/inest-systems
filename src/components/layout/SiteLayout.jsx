import Footer from './Footer.jsx'
import Header from './Header.jsx'
import SkipLink from '../ui/SkipLink.jsx'

function SiteLayout({ children }) {
  return (
    <>
      <SkipLink />
      <Header />
      {children}
      <Footer />
    </>
  )
}

export default SiteLayout
