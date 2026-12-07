import { Route, Routes } from 'react-router-dom'
import SiteLayout from './components/layout/SiteLayout.jsx'
import { pageRoutes } from './data/pageRoutes.js'
import AboutPage from './pages/AboutPage.jsx'
import HomePage from './pages/HomePage.jsx'
import PagePlaceholder from './pages/PagePlaceholder.jsx'
import ServicesPage from './pages/ServicesPage.jsx'
import SoftwareWebDevelopmentPage from './pages/SoftwareWebDevelopmentPage.jsx'
import ITServicesSupportPage from './pages/ITServicesSupportPage.jsx'
import DigitalProductsInnovationPage from './pages/DigitalProductsInnovationPage.jsx'
import SolutionsPage from './pages/SolutionsPage.jsx'
import OurWorkPage from './pages/OurWorkPage.jsx'
import ContactPage from './pages/ContactPage.jsx'

function NotFoundPage() {
  return <PagePlaceholder title="Page not found" />
}

function App() {
  return (
    <SiteLayout>
      <Routes>
        {pageRoutes.map(({ path, title }) => (
          <Route
            key={path}
            path={path}
            element={
              path === '/' ? (
                <HomePage />
              ) : path === '/about' ? (
                <AboutPage />
              ) : path === '/services' ? (
                <ServicesPage />
              ) : path === '/services/software-web-development' ? (
                <SoftwareWebDevelopmentPage />
              ) : path === '/services/it-services-support' ? (
                <ITServicesSupportPage />
              ) : path === '/services/digital-products-innovation' ? (
                <DigitalProductsInnovationPage />
              ) : path === '/solutions' ? (
                <SolutionsPage />
              ) : path === '/work' ? (
                <OurWorkPage />
              ) : path === '/contact' ? (
                <ContactPage />
              ) : (
                <PagePlaceholder title={title} />
              )
            }
          />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </SiteLayout>
  )
}

export default App
