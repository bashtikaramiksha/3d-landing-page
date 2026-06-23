import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ScrollStory from './components/ScrollStory';
import DashboardPreview from './components/DashboardPreview';
import SalesTrackerMap from './components/SalesTrackerMap';
import MobileAppPreview from './components/MobileAppPreview';
import Features from './components/Features';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';

function App() {
  return (
    <div className="relative min-h-screen bg-dark-bg text-gray-200 overflow-x-hidden selection:bg-accent-purple/35 selection:text-white">
      {/* Top Navbar */}
      <Navbar />

      {/* Main Content Sections */}
      <main>
        <Hero />
        <ScrollStory />
        <DashboardPreview />
        <SalesTrackerMap />
        <MobileAppPreview />
        <Features />
        <CallToAction />
      </main>

      {/* Footer Details */}
      <Footer />
    </div>
  );
}

export default App;
