import Navbar from '@/components/workshop/Navbar';
import HeroSection from '@/components/workshop/HeroSection';
import WorkshopDetails from '@/components/workshop/WorkshopDetails';
import LearningOutcomes from '@/components/workshop/LearningOutcomes';
import FAQSection from '@/components/workshop/FAQSection';
import RegistrationForm from '@/components/workshop/RegistrationForm';
import Footer from '@/components/workshop/Footer';

export default function WorkshopPage() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <WorkshopDetails />
      <LearningOutcomes />
      <FAQSection />
      <RegistrationForm />
      <Footer />
    </main>
  );
}
