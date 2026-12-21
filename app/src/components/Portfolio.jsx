import Navbar from './Navbar'
import Hero from './Hero'
import FeaturedReels from './FeaturedReels'
import Thumbnails from './Thumbnails'
import Services from './Services'
import FAQ from './FAQ'
import CTA from './CTA'
import Footer from './Footer'
import CustomCursor from './CustomCursor'

export default function Portfolio() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <FeaturedReels />
        <Thumbnails />
        <Services />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
