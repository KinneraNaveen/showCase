import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
// Removed unused heroicons after switching to minimal dashes navigation

const FeatureShowcase = () => {
  const [currentFeature, setCurrentFeature] = useState(0);
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: false
  });

  const features = [
    {
      id: 1,
      title: "TEXT HEADING DISPLAY",
      description: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      gradient: "from-pink-500 to-purple-600"
    },
    {
      id: 2,
      title: "FEATURE TWO HEADING",
      description: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum.",
      gradient: "from-blue-500 to-indigo-600"
    },
    {
      id: 3,
      title: "FEATURE THREE TITLE",
      description: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium totam rem aperiam eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.",
      gradient: "from-green-500 to-teal-600"
    },
    {
      id: 4,
      title: "FEATURE FOUR HEADING",
      description: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt neque porro quisquam est qui dolorem ipsum quia dolor sit amet.",
      gradient: "from-orange-500 to-red-600"
    },
    {
      id: 5,
      title: "FEATURE FIVE TITLE",
      description: "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident similique sunt in culpa.",
      gradient: "from-purple-500 to-pink-600"
    }
  ];

  // Auto-switch features on scroll
  useEffect(() => {
    if (inView) {
      const handleScroll = () => {
        const scrollProgress = scrollYProgress.get();
        const featureIndex = Math.floor(scrollProgress * features.length);
        const clampedIndex = Math.min(Math.max(featureIndex, 0), features.length - 1);
        setCurrentFeature(clampedIndex);
      };

      const unsubscribe = scrollYProgress.on("change", handleScroll);
      return () => unsubscribe();
    }
  }, [inView, scrollYProgress, features.length]);

  const nextFeature = () => {
    setCurrentFeature((prev) => (prev + 1) % features.length);
  };

  const prevFeature = () => {
    setCurrentFeature((prev) => (prev - 1 + features.length) % features.length);
  };

  const selectFeature = (index) => {
    setCurrentFeature(index);
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-white">
      {/* Spacer for scroll effect */}
      <div className="hidden md:block h-screen"></div>
      
      {/* Sticky Feature Showcase Section */}
      <div 
        ref={ref}
        className={`${
          inView ? 'md:fixed md:top-0 md:left-0 md:w-full md:z-50' : 'relative'
        } bg-white min-h-screen flex items-center justify-center px-4 py-8`}
      >
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            
            {/* Left Section - Text and Navigation */}
            <div className="space-y-6">
              <div className="space-y-4">
                <div className="text-blue-600 text-sm font-medium">
                  Feature No.{currentFeature + 1} -
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold text-black leading-tight">
                  {features[currentFeature].title}
                </h2>
                <p className="text-gray-700 leading-relaxed text-lg">
                  {features[currentFeature].description}
                </p>
              </div>
              
              {/* Navigation - minimal dashes with blue center bar */}
              <div className="flex items-center space-x-5 select-none">
                <button
                  onClick={prevFeature}
                  aria-label="Previous feature"
                  className="group"
                >
                  <div className="h-0.5 w-4 bg-gray-500 group-hover:bg-gray-700 transition-colors"></div>
                </button>
                <div className="h-6 w-1 bg-blue-500 rounded-full"></div>
                <button
                  onClick={nextFeature}
                  aria-label="Next feature"
                  className="group"
                >
                  <div className="h-0.5 w-4 bg-gray-500 group-hover:bg-gray-700 transition-colors"></div>
                </button>
              </div>
            </div>

            {/* Center Section - iPhone */}
            <div className="order-first lg:order-none flex justify-center">
              <motion.div
                key={currentFeature}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="relative"
              >
                {/* iPhone Frame */}
                <div className="relative w-56 h-[26rem] sm:w-64 sm:h-[29rem] md:w-72 md:h-[33rem] lg:w-80 lg:h-[37rem] bg-black rounded-[2.5rem] p-[6px] shadow-xl">
                  {/* Right-side button (subtle) */}
                  <div className="absolute right-[-2px] md:right-[-3px] top-[22%] w-px md:w-[2px] h-9 md:h-12 bg-gray-400 rounded-full opacity-55"></div>
                  {/* Bezel */}
                  <div className="w-full h-full bg-[#121212] rounded-[2.2rem] overflow-hidden relative p-[6px]">
                    {/* Notch with camera and speaker (refined) */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-8 bg-[#121212] rounded-b-2xl z-20 shadow-[0_2px_6px_rgba(0,0,0,0.35)]">
                      {/* Speaker */}
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-1.5 bg-[#2a2a2a] rounded-full"></div>
                      {/* Camera dot */}
                      <div className="absolute top-1/2 right-3 -translate-y-1/2 w-2.5 h-2.5 bg-black rounded-full flex items-center justify-center">
                        <div className="w-1 h-1 bg-white rounded-full"></div>
                      </div>
                    </div>

                    {/* Screen with Gradient */}
                    <div className={`w-full h-full bg-gradient-to-b ${features[currentFeature].gradient} rounded-[2rem]`}></div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right Section - Feature List */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-black mb-6">
                Feature Showcase
              </h3>
              <div className="space-y-3">
                {features.map((feature, index) => (
                  <div
                    key={feature.id}
                    className="flex items-center cursor-pointer group"
                    onClick={() => selectFeature(index)}
                  >
                    {/* Blue Indicator Bar */}
                    <div className={`w-1 h-8 mr-4 transition-all duration-300 ${
                      index === currentFeature 
                        ? 'bg-blue-600' 
                        : 'bg-transparent'
                    }`}></div>
                    
                    {/* Feature Text */}
                    <span className={`text-lg transition-all duration-300 ${
                      index === currentFeature
                        ? 'text-black font-semibold'
                        : 'text-gray-600 group-hover:text-gray-800'
                    }`}>
                      Feature {feature.id}: Lorem ipsum dolor
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom spacer for scroll effect */}
      <div className="hidden md:block h-[70vh]"></div>
    </div>
  );
};

export default FeatureShowcase;
