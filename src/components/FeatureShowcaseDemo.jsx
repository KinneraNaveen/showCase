import React from 'react';
import FeatureShowcase from './FeatureShowcase';

const FeatureShowcaseDemo = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold text-gray-900 text-center">
            Feature Showcase Demo
          </h1>
          <p className="text-lg text-gray-600 text-center mt-2">
            Scroll down to see the sticky feature showcase in action
          </p>
        </div>
      </div>

      {/* Top Content */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold mb-6">
            Welcome to Our Platform
          </h2>
          <p className="text-xl max-w-3xl mx-auto">
            Discover amazing features that will revolutionize your experience. 
            Scroll down to explore our interactive feature showcase.
          </p>
        </div>
      </div>

      {/* Feature Showcase Component */}
      <FeatureShowcase />

      {/* Bottom Content */}
      <div className="bg-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Experience the full power of our platform with all the features you just explored.
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition-colors">
            Get Started Now
          </button>
        </div>
      </div>

      {/* Additional Content for Scroll Testing */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-12">
            Additional Features
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🚀</span>
              </div>
              <h4 className="text-xl font-semibold mb-2">Fast Performance</h4>
              <p className="text-gray-600">
                Lightning-fast loading times and smooth interactions.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔒</span>
              </div>
              <h4 className="text-xl font-semibold mb-2">Secure & Reliable</h4>
              <p className="text-gray-600">
                Enterprise-grade security and 99.9% uptime guarantee.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💡</span>
              </div>
              <h4 className="text-xl font-semibold mb-2">Smart Features</h4>
              <p className="text-gray-600">
                AI-powered insights and intelligent automation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeatureShowcaseDemo;
