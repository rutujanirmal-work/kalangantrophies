import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router'
import Layout from '../components/common/components/Layout'
import { HOME_PATH } from '../components/common/constants/navigation'
import LandingV1 from '../components/LandingV1/LandingV1'
import LandingV2 from '../components/LandingV2/LandingV2'
// Version 3 loads as a separate chunk, only when /v3 is opened
const LandingV3 = lazy(() => import('../components/LandingV3/LandingV3'))
import AboutPage from '../components/AboutPage/AboutPage'
import ProductsPage from '../components/ProductsPage/ProductsPage'
import ProductDetailPage from '../components/ProductDetailPage/ProductDetailPage'
import OccasionsPage from '../components/OccasionsPage/OccasionsPage'
import GalleryPage from '../components/GalleryPage/GalleryPage'
import QuotePage from '../components/QuotePage/QuotePage'
import FaqPage from '../components/FaqPage/FaqPage'
import ContactPage from '../components/ContactPage/ContactPage'
import NotFoundPage from '../components/NotFoundPage/NotFoundPage'

// Every page of the site is registered here.
//
// Landing-page versions (design proposals for the client), opened by URL:
//   /v1  Noir & Gold: uses the shared Layout (navbar + footer)
//   /v2  White & Gold Daylight: standalone, own theme, navbar and footer
//   /v3  Porcelain & Brass: standalone, 3D turntable hero (lazy-loaded)
// "/" redirects to HOME_PATH (/v1 for now).
function AppRoutes() {
  return (
    <Routes>
      <Route index element={<Navigate to={HOME_PATH} replace />} />
      <Route path="v2" element={<LandingV2 />} />
      <Route
        path="v3"
        element={
          <Suspense fallback={<div className="min-h-svh bg-v3-paper" />}>
            <LandingV3 />
          </Suspense>
        }
      />

      <Route element={<Layout />}>
        <Route path="v1" element={<LandingV1 />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="products/:categorySlug" element={<ProductsPage />} />
        <Route path="products/:categorySlug/:productSlug" element={<ProductDetailPage />} />
        <Route path="occasions" element={<OccasionsPage />} />
        <Route path="occasions/:occasionSlug" element={<OccasionsPage />} />
        <Route path="our-work" element={<GalleryPage />} />
        <Route path="get-a-quote" element={<QuotePage />} />
        <Route path="faq" element={<FaqPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default AppRoutes
