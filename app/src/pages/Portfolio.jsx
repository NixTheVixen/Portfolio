import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import FeaturedReels from '../components/FeaturedReels'
import Thumbnails from '../components/Thumbnails'
import CTA from '../components/CTA'
import Footer from '../components/Footer'
import Snowflakes from '../components/Snowflakes'
import CustomCursor from '../components/CustomCursor'

export default function Portfolio() {
  return (
    <>
      <CustomCursor />
      <Snowflakes />
      <Navbar />
      <main>
        <Hero />
        <FeaturedReels />
        <Thumbnails />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
