"use client";

import React, { useState } from "react";
import type { Variants } from "framer-motion";
import { motion } from "framer-motion";
import { Search, MapPin, Calendar, Dumbbell, ChevronDown } from "lucide-react";
import { tv } from "tailwind-variants";
import Text from "../../component/Text";
import Button from "../../component/Button";

// ---------- Framer Variants ----------
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.8, staggerChildren: 0.2 },
  },
};

const itemVariants: Variants = {
  hidden: { y: 30, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
};

const searchBarVariants: Variants = {
  hidden: { y: 50, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.8, delay: 0.6, ease: "easeOut" } },
};

const badgeVariants: Variants = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { type: "spring", stiffness: 200, damping: 15, delay: 0.3 },
  },
};

// ---------- Tailwind Variants ----------
const hero = tv({
  slots: {
    base: "relative min-h-screen bg-transparent overflow-hidden", 
    gradientTop: "absolute top-0 left-0 w-full h-full to-transparent",
    gradientCircle: "absolute bottom-0 right-0 w-96 h-96 bg-gradient-radial from-yellow-400/30 to-transparent rounded-full blur-3xl",
    container: "relative z-10 flex flex-col items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8",
    badge: "mb-4 flex items-center gap-2 bg-yellow-400/20 border border-yellow-400/30 rounded-full px-4 py-2 backdrop-blur-sm", 
    highlight: "bg-gradient-to-r from-yellow-400 to-yellow-300 bg-clip-text text-transparent",
    searchWrapper: "w-full max-w-5xl ",
    searchBox: "bg-white/95 backdrop-blur-lg rounded-4xl shadow-2xl p-2",
    searchGrid: "grid grid-cols-1 md:grid-cols-4 gap-4",
    searchInput: "w-full border-0 focus:ring-0 focus:outline-none text-gray-800 placeholder-gray-400 bg-transparent text-sm",
    dropdown: "absolute top-full left-0 right-0 mt-1 bg-white rounded-lg shadow-lg border z-50",
    searchButton: "w-full bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black font-semibold py-4 px-8  rounded-2xl  transition-all duration-200 flex items-center justify-center gap-2",
    statsGrid: "mt-8 flex sm:grid grid-cols-1 sm:grid-cols-3 gap-8 text-center",
  },
});
const MotionText = motion(Text);
const MotionButton = motion(Button);
const {
  base, gradientTop, gradientCircle,
  container, badge, highlight,
  searchWrapper, searchBox, searchGrid, searchInput,
  dropdown, searchButton, statsGrid
} = hero();

const Hero: React.FC = () => {
  const [location, setLocation] = useState("");
  const [trainingType, setTrainingType] = useState("");
  const [date, setDate] = useState("");
  const [showLocation, setShowLocation] = useState(false);
  const [showTraining, setShowTraining] = useState(false);

  const handleSearch = () => {
    console.log({ location, trainingType, date });
  };

  return (
    <div className={base()}>
      {/* overlay + pattern */} 
      <div>
        <div className={gradientTop()} />
        <div className={gradientCircle()} />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className={container()}
      >
        {/* Badge */}
        <motion.div variants={badgeVariants} className={badge()}>
          <Dumbbell className="w-4 h-4 text-yellow-400" />
          <Text as="small" className="text-yellow-400">
            Smart Fitness starts here
          </Text>
        </motion.div>

        {/* Heading */}
       <MotionText variants={itemVariants} as="h1">
  Your Global <span className={highlight()}>Fitness</span> Companion
</MotionText>

        {/* Subtitle */}
        <MotionText as="h6" className="pb-4 text-center" variants={itemVariants}>
          Discover and book top gyms and certified personal trainers worldwide.
        </MotionText>

        {/* Search bar */}
        <motion.div variants={searchBarVariants} className={searchWrapper()}>
          <div className={searchBox()}>
            <div className={searchGrid()}>
              {/* Location */}
              <div className="relative">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-gray-400" />
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Location
                    </label>
                    <div className="relative">
                      <input
                        className={searchInput()}
                        placeholder="City or address"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        onFocus={() => setShowLocation(true)}
                        onBlur={() => setTimeout(() => setShowLocation(false), 150)}
                      />
                      <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    </div>
                  </div>
                </div>

                {showLocation && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={dropdown()}
                  >
                    {["New York", "London", "Sydney"].map((city) => (
                      <div
                        key={city}
                        onClick={() => {
                          setLocation(city);
                          setShowLocation(false);
                        }}
                        className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm"
                      >
                        {city}
                      </div>
                    ))}
                  </motion.div>
                )}
              </div>

              {/* Training */}
              <div className="relative">
                <div className="flex items-center gap-3">
                  <Dumbbell className="w-5 h-5 text-gray-400" />
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Training Type
                    </label>
                    <div className="relative">
                      <input
                        className={searchInput()}
                        placeholder="Select training type"
                        value={trainingType}
                        onChange={(e) => setTrainingType(e.target.value)}
                        onFocus={() => setShowTraining(true)}
                        onBlur={() => setTimeout(() => setShowTraining(false), 150)}
                      />
                      <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    </div>
                  </div>
                </div>

                {showTraining && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={dropdown()}
                  >
                    {["Personal Training", "Yoga", "CrossFit"].map((t) => (
                      <div
                        key={t}
                        onClick={() => {
                          setTrainingType(t);
                          setShowTraining(false);
                        }}
                        className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm"
                      >
                        {t}
                      </div>
                    ))}
                  </motion.div>
                )}
              </div>

              {/* Date */}
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-gray-400" />
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Date
                  </label>
                  <input
                    type="date"
                    className={searchInput()}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                  />
                </div>
              </div>

              {/* Search Button */}
              <div className="flex items-end">
                <MotionButton
                  onClick={handleSearch}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={searchButton()}
                  label={
                    <span className="flex items-center gap-2">
                      <Search className="w-5 h-5" />
                      <span className="inline">Search</span>
                    </span>
                  }
                >
                </MotionButton>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div variants={itemVariants} className={statsGrid()}>
          {[
            { value: "10K+", label: "Certified Trainers" },
            { value: "500+", label: "Partner Gyms" },
            { value: "50+", label: "Countries" },
          ].map((s) => (
            <div key={s.label} className="text-white">
              <div className="text-2xl sm:text-3xl font-bold text-yellow-400">{s.value}</div>
              <div className="text-gray-300 text-sm">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Hero;
