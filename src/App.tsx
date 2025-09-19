import Header from './components/Header';
import Hero from './components/Hero';
import FilterTabs from './components/FilterTabs';
import PortfolioGrid from './components/PortfolioGrid';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import { usePortfolioFilter } from './hooks/usePortfolioFilter';
import { projects } from './data/projects';
import type { PortfolioStats, ContactFormData } from './types';

const stats: PortfolioStats = {
  projectsCompleted: '14+',
  averageBuildTime: '2-4',
  performanceScore: '95+'
};

function App() {
  const { filteredProjects, activeCategory, setActiveCategory, categories } = usePortfolioFilter(projects);

  const handleContactSubmit = (data: ContactFormData) => {
    console.log('Contact form submitted:', data);
    // Additional client-side handling if needed
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main>
        <Hero stats={stats} />

        <section id="portfolio" className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Featured Projects
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                From business websites to advanced AI applications - see what we've built for our clients
              </p>
            </div>

            <FilterTabs
              categories={categories}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />

            <PortfolioGrid
              projects={filteredProjects}
              activeCategory={activeCategory}
            />
          </div>
        </section>

        <section className="bg-gradient-to-br from-gradient-start to-gradient-end text-white py-16 text-center">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-4xl font-bold mb-4">
              Ready to Join Our Portfolio?
            </h2>
            <p className="text-xl mb-8 opacity-95">
              Let's build something amazing for your business - fast delivery, premium quality, unbeatable results
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="#contact"
                className="bg-primary text-dark px-8 py-4 rounded-lg text-lg font-bold transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                Start Your Project
              </a>
              <a
                href="#portfolio"
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-bold transition-all duration-300 hover:bg-white hover:text-gradient-end"
              >
                View Our Work
              </a>
            </div>
          </div>
        </section>

        <section id="contact" className="py-16 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4">
            <ContactForm
              onSubmit={handleContactSubmit}
              className="max-w-3xl mx-auto"
            />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
