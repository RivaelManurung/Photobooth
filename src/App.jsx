import { useState } from 'react';
import LandingPage from './components/LandingPage';
import PhotoBooth from './components/PhotoBooth';
import ResultPage from './components/ResultPage';
import LayoutSelection from './components/LayoutSelection';
import StyleSelection from './components/StyleSelection';
import GalleryPage from './components/GalleryPage';
import FeaturesPage from './components/FeaturesPage';
import LoginPage from './components/LoginPage';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('landing');
  const [capturedImages, setCapturedImages] = useState([]);
  const [photoCount, setPhotoCount] = useState(3);
  const [selectedStyle, setSelectedStyle] = useState(null);

  const startFlow = () => {
    setCapturedImages([]); // Clear previous session images when starting new
    setCurrentView('layout-selection');
  };

  const handleLayoutSelect = (count) => {
    setPhotoCount(count);
    setCurrentView('style-selection');
  };

  const handleStyleSelect = (style) => {
    setSelectedStyle(style);
    setCurrentView('booth');
  };

  const handleCaptureComplete = (images) => {
    setCapturedImages(images);
    setCurrentView('result');
  };

  const resetBooth = () => {
    // Don't clear images here so they can be shown on dashboard
    setCurrentView('landing');
  };

  const goBackToLayout = () => {
    setCurrentView('layout-selection');
  };

  return (
    <div className="app-container">
      {currentView === 'landing' && (
        <LandingPage
          onStart={startFlow}
          onNavigate={(page) => setCurrentView(page)}
          recentPhotos={capturedImages}
        />
      )}

      {currentView === 'gallery' && (
        <GalleryPage onBack={() => setCurrentView('landing')} />
      )}

      {currentView === 'features' && (
        <FeaturesPage onBack={() => setCurrentView('landing')} />
      )}

      {currentView === 'login' && (
        <LoginPage onBack={() => setCurrentView('landing')} />
      )}

      {currentView === 'layout-selection' && (
        <LayoutSelection
          onSelect={handleLayoutSelect}
          onBack={() => setCurrentView('landing')}
        />
      )}

      {currentView === 'style-selection' && (
        <StyleSelection
          layoutCount={photoCount}
          onSelect={handleStyleSelect}
          onBack={goBackToLayout}
        />
      )}

      {currentView === 'booth' && (
        <PhotoBooth
          photoCount={photoCount}
          onComplete={handleCaptureComplete}
          onCancel={resetBooth}
        />
      )}

      {currentView === 'result' && (
        <ResultPage
          images={capturedImages}
          selectedTemplate={selectedStyle}
          onRetake={resetBooth}
        />
      )}
    </div>
  );
}

export default App;
