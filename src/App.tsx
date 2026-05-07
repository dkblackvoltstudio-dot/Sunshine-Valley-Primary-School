/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Features from './components/Features';
import Activities from './components/Activities';
import Footer from './components/Footer';
import FloatingBubbles from './components/FloatingBubbles';
import Testimonials from './components/Testimonials';
import AdmissionsCTA from './components/AdmissionsCTA';
import Achievements from './components/Achievements';
import AdmissionForm from './components/AdmissionForm';
import Calendar from './components/Calendar';
import Gallery from './components/Gallery';

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <FloatingBubbles />
      <Navbar />
      <Hero />
      <Stats />
      <Features />
      <Activities />
      <Testimonials />
      <AdmissionsCTA />
      <AdmissionForm />
      <Achievements />
      <Gallery />
      <Calendar />
      <Footer />
    </div>
  );
}
