import React from 'react';
import { tv } from 'tailwind-variants';
import { motion } from 'framer-motion';

import Text from '../component/Text';

const containerVariants = tv({
  base: 'w-full py-16 px-4 sm:px-6 lg:px-8',
});

const headerVariants = tv({
  base: 'text-center mb-12 lg:mb-16',
});

const titleVariants = tv({
  base: 'text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4',
});

const subtitleVariants = tv({
  base: 'max-w-md mx-auto',
}); 

const gridContainer = tv({
  base: 'hidden sm:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12',
});

const mobileCarouselContainer = tv({
  base: 'flex sm:hidden space-x-6 overflow-x scrollbar-none px-2',
});

const cardVariants = tv({
  base: 'flex flex-col items-center text-center group cursor-pointer min-w-[250px]',
});

const iconContainerVariants = tv({
  base: 'mb-6 relative',
  variants: {
    shadow: {
      true: 'shadow-[0_4px_15px_rgba(0,0,0,0.1)]',
    },
  },
});

const paragraphVariants = tv({
  base: 'max-w-40',
});

const iconVariants = tv({
  base: 'h-12 w-12 sm:w-16 sm:h-16 transition-transform duration-300 group-hover:scale-110 filter drop-shadow-md',
});

interface StepCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const StepCard: React.FC<StepCardProps> = ({ icon, title, description }) => {
  return (
    <div className={cardVariants()}>
      <div className={iconContainerVariants({ shadow: true })}>
        <div>{icon}</div>
      </div>

      <Text as="h5">{title}</Text>

      <Text as="p" className={paragraphVariants()}>
        {description}
      </Text>
    </div>
  );
};

const HowGymscannerWorks: React.FC = () => {
  const steps = [
    {
      icon: <img src="/src/assets/icon1.svg" className={iconVariants()} />,
      title: 'Search Anywhere',
      description: 'Enter your location, date, and training type',
    },
    {
      icon: <img src="/src/assets/icon2.svg" className={iconVariants()} />,
      title: 'Compare & Choose',
      description: 'View top-rated gyms and trainers near you',
    },
    {
      icon: <img src="/src/assets/icon3.svg" className={iconVariants()} />,
      title: 'Book Instantly',
      description: 'Reserve and pay securely — no commitment',
    },
  ];

  return (
    <section className={containerVariants()}>
      <div className="max-w-7xl mx-auto">
        <div className={headerVariants()}>
          <Text as="h2" className={titleVariants()}>
            How Gymscanner Works
          </Text>

          <Text as="h6" className={subtitleVariants()}>
            Find a trainer or gym in just a few clicks
          </Text>
        </div>

        {/* Mobile carousel */}
        <motion.div
          className={mobileCarouselContainer()}
          drag="x"
          dragConstraints={{ left: -100, right: 0 }}
          whileTap={{ cursor: 'grabbing' }}
        >
          {steps.map((step, index) => (
            <StepCard
              key={`mobile-${index}`}
              icon={step.icon}
              title={step.title}
              description={step.description}
            />
          ))}
        </motion.div>

        {/* Desktop grid */}
        <div className={gridContainer()}>
          {steps.map((step, index) => (
            <StepCard
              key={`desktop-${index}`}
              icon={step.icon}
              title={step.title}
              description={step.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowGymscannerWorks;
