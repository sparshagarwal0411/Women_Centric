import Hero  from '../components/Hero';
import { Features } from '../components/Features';
import { HowItWorks } from '../components/HowItWorks';
import { Impact } from '../components/Impact';
import { Contact } from '../components/Contact';

export function Home() {
  return (
    <>
      <Hero />
      <div id="features">
        <Features />
      </div>
      <div id="how-it-works">
        <HowItWorks />
      </div>
      <div id="community">
        <Impact />
      </div>
      <div id="contact">
        <Contact />
      </div>
    </>
  );
}
