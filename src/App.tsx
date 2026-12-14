import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { scrollToAnchor, useMintScrollChoreography } from './hooks/useMintScrollChoreography';
import { BookingSection } from './components/BookingSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { ComparisonSection } from './components/ComparisonSection';
import { CustomCursor } from './components/CustomCursor';
import { DetailModal, type ModalState } from './components/DetailModal';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { IndustriesAndInsightsSection } from './components/IndustriesAndInsightsSection';
import { Navbar } from './components/Navbar';
import { ProcessAndSprintsSection } from './components/ProcessAndSprintsSection';
import { QuotesAndStackSection } from './components/QuotesAndStackSection';
import { StatementSection } from './components/StatementSection';
import { StudioGallerySection } from './components/StudioGallerySection';
import { WhatWeDoSection } from './components/WhatWeDoSection';
import { type SprintPackage } from './data/bigstepData';

export default function App() {
  const [modal, setModal] = useState<ModalState>(null);
  const [selectedSprintPackage, setSelectedSprintPackage] = useState<SprintPackage | null>(null);

  useMintScrollChoreography(Boolean(modal));

  const handleBookSprint = (sprint: SprintPackage) => {
    setSelectedSprintPackage(sprint);
    setModal(null);
    window.setTimeout(() => {
      scrollToAnchor('#book');
    }, 60);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#0B0E11] text-white font-body">
        <Navbar />

        <main id="top" className="flex-1">
          <HeroSection />

          <StatementSection />

          <WhatWeDoSection
            onSelectPractice={(practice) => setModal({ type: 'practice', data: practice })}
          />

          <CaseStudiesSection
            onSelectCaseStudy={(study) => setModal({ type: 'case', data: study })}
          />

          <ProcessAndSprintsSection
            onSelectSprint={(sprint) => setModal({ type: 'sprint', data: sprint })}
          />

          <ComparisonSection
            onOpenLeadership={() => setModal({ type: 'leadership' })}
          />

          <IndustriesAndInsightsSection
            onSelectGuide={(guide) => setModal({ type: 'guide', data: guide })}
          />

          <StudioGallerySection />

          <QuotesAndStackSection />

          <FaqSection />

          <BookingSection
            selectedPackage={selectedSprintPackage}
            onClearPackage={() => setSelectedSprintPackage(null)}
          />
        </main>

        <Footer onOpenLegal={(doc) => setModal({ type: 'legal', doc })} />

        <DetailModal
          modal={modal}
          onClose={() => setModal(null)}
          onBookSprint={handleBookSprint}
        />

        <CustomCursor />
      </div>
    </MotionConfig>
  );
}
