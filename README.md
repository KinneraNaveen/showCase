# Feature Showcase - Interactive UI Component

A React-based interactive feature showcase component that demonstrates advanced UI behaviors including sticky positioning, scroll-based animations, and responsive design.

## Features Implemented

### ✅ Core Requirements
- **Feature Showcase Section**: Exact replica of the reference image with three-column layout
- **Interactive Feature Points**: Clicking on right-side features highlights with blue indicator
- **Dynamic Content Updates**: iPhone image, heading, and body text update based on selected feature
- **Navigation Arrows**: Left/right arrows below text for manual feature switching
- **Sticky Behavior**: Section becomes fixed when entering viewport
- **Scroll-based Auto-switching**: Features automatically switch (1→5) based on scroll position
- **Responsive Design**: Mobile-friendly layout with proper UI arrangement

### 🎨 Visual Design
- **Three-column Layout**: Text/navigation, iPhone mockup, feature list
- **iPhone Mockup**: Realistic device frame with notch and gradient screen
- **Blue Highlight Indicator**: Vertical bar that appears next to active feature
- **Smooth Animations**: Framer Motion powered transitions
- **Gradient Backgrounds**: Different color schemes for each feature

### 📱 Responsive Features
- **Desktop**: Full three-column layout
- **Mobile**: Stacked layout with proper spacing
- **Touch-friendly**: Optimized for mobile interactions

## Technologies Used

- **React 18** - UI framework
- **Framer Motion** - Animation library
- **React Intersection Observer** - Scroll detection
- **Heroicons** - Icon library
- **Tailwind CSS** - Styling framework

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone or download the project
2. Navigate to the project directory:
   ```bash
   cd feature-showcase
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm start
   ```

5. Open [http://localhost:3000](http://localhost:3000) to view it in the browser

## How to Use

### Basic Usage
```jsx
import FeatureShowcase from './components/FeatureShowcase';

function App() {
  return (
    <div>
      <FeatureShowcase />
    </div>
  );
}
```

### Demo Version
```jsx
import FeatureShowcaseDemo from './components/FeatureShowcaseDemo';

function App() {
  return (
    <div>
      <FeatureShowcaseDemo />
    </div>
  );
}
```

## Component Structure

### FeatureShowcase.jsx
- Main component with all interactive functionality
- Handles scroll detection and sticky positioning
- Manages feature state and transitions

### FeatureShowcaseDemo.jsx
- Wrapper component with additional content
- Demonstrates full scroll behavior
- Includes header and footer sections

## Customization

### Adding New Features
Edit the `features` array in `FeatureShowcase.jsx`:

```javascript
const features = [
  {
    id: 1,
    title: "Your Feature Title",
    description: "Your feature description...",
    gradient: "from-color1 to-color2"
  },
  // Add more features...
];
```

### Styling
- Uses Tailwind CSS classes for styling
- Custom gradients can be added using Tailwind's gradient utilities
- Responsive breakpoints: `sm:`, `md:`, `lg:`, `xl:`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Optimized animations using Framer Motion
- Efficient scroll detection with Intersection Observer
- Minimal re-renders with proper React hooks usage

## License

This project is created for demonstration purposes.
