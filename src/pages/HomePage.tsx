import Header from '../components/Header';
import Hero from '../components/Hero';
import CategoriesSection from '../components/CategoriesSection';
import ProductGrid from '../components/ProductGrid';
import StorySection from '../components/StorySection';
import TestimonialsSection from '../components/TestimonialsSection';
import NewsletterSection from '../components/NewsletterSection';
import Footer from '../components/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FAF3E0] overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <CategoriesSection />
        <ProductGrid />
        <StorySection />
        <TestimonialsSection />
        <NewsletterSection />
      </main>
      <Footer />
    </div>
  );
}
