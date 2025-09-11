import Text from "./Text";
import { motion } from 'framer-motion';
import { tv } from 'tailwind-variants';
const containerVariants = tv({
  base: 'min-h-screen flex items-center py-12 px-4 sm:px-6 lg:px-8',
});

const contentVariants = tv({
  base: 'max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 space-x-10 items-center',
});

const imageContainerVariants = tv({
  base: 'relative order-2 lg:order-1',
});

const imageWrapperVariants = tv({
  base: 'relative rounded-4xl overflow-hidden shadow-2xl px-1 transform perspective',
});
 
const textContainerVariants = tv({
  base: 'order-1 lg:order-2 space-y-6 lg:space-y-8 ',
});

const featuresListVariants = tv({
  base: 'space-y-6 lg:space-y-8',
});

const featureItemVariants = tv({
  base: 'flex sm:items-start space-x-4 group px-9',
});

const iconContainerVariants = tv({
  base: 'flex-shrink-0 w-6 h-6 sm:w-12 sm:h-12 bg-yellow-400 rounded-lg flex items-center justify-center group-hover:bg-yellow-300 transition-colors duration-300',
}); 

interface FeatureItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
}

const FeatureItem: React.FC<FeatureItemProps> = ({ icon, title, description, delay }) => (
  <motion.div
    className={featureItemVariants()}
    initial={{ opacity: 0, x: 50 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.6, delay }}
    whileHover={{ x: 5 }}
  >
    <motion.div
      className={iconContainerVariants()}
      whileHover={{ scale: 1.1, rotate: 5 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {icon}
    </motion.div>
    
    <div className="flex-1">
      <Text as="h5" className="mb-1 group-hover:text-yellow-300 transition-colors duration-300">
        {title}
      </Text>
      <Text as="p" className="text-gray-400 leading-relaxed">
        {description}
      </Text>
    </div>
  </motion.div>
);

const WhyPeopleLoveGymscanner = () => {
  const features = [
    {
      icon: <img src="/src/assets/logo1.svg" />,
      title: "Worldwide Access",
      description: "Find gyms and trainers in 100+ cities"
    },
    {
      icon: <img src="/src/assets/logo2.svg" />,
      title: "No Membership Required",
      description: "Pay-per-session, No contracts, ever."
    },
    {
      icon: <img src="/src/assets/logo3.svg" />,
      title: "Verified Trainers & Gyms",
      description: "Curated professionals, rated by real users"
    },
    {
      icon: <img src="/src/assets/logo4.svg" />,
      title: "Instant Booking",
      description: "Book in minutes, with real-time availability"
    }
  ];

  return (
    <section className={containerVariants()}>
      <div className={contentVariants()}>
        {/* Image Section */}
        <motion.div
          className={imageContainerVariants()}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className={imageWrapperVariants()}> 
             <div className="basis-1/2">
  <div className="max-w-md container mx-auto">
    <img className="w-full opacity-100" src="/src/assets/vector.svg" alt="Empty Hoodie"/>
    <div className="place-items-center">
      <img className="w-2/3 absolute top-[-1rem] right 1/4 place-items-center h-[30rem] opacity-70 " src="/src/assets/bodyBuilder.png" alt="Picked NFT to Print"/>
    </div>
  </div>
</div>
          </div>
        </motion.div>

        {/* Content Section */}
        <motion.div
          className={textContainerVariants()}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className=" text-center sm:text-start">
            <Text as="h2" className="mb-4">
              Why People Love Gymscanner
            </Text>
            <Text as="p">
              A smarter way to stay fit anywhere in the world
            </Text>
          </div>

          <div className={featuresListVariants()}>
            {features.map((feature, index) => (
              <FeatureItem
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                delay={index * 0.1}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default WhyPeopleLoveGymscanner
