import { useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { EditorPanel } from './components/EditorPanel';
import { PreviewPanel } from './components/PreviewPanel';

interface ThemeConfig {
  backgroundColor: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  textColor: string;
  borderRadius: number;
  shadowIntensity: number;
  transparency: number;
  menuStyle: string;
}

function App() {
  const [activeSection, setActiveSection] = useState('branding');
  const [saved, setSaved] = useState(false);
  const [theme, setTheme] = useState<ThemeConfig>({
    backgroundColor: '#001F18',
    primaryColor: '#537D57',
    secondaryColor: '#3C6647',
    accentColor: '#B7D3AE',
    textColor: '#FFFFFF',
    borderRadius: 10,
    shadowIntensity: 50,
    transparency: 0,
    menuStyle: 'moderno',
  });

  const handleThemeChange = (updates: Partial<ThemeConfig>) => {
    setTheme((prev) => ({ ...prev, ...updates }));
    setSaved(false);
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handlePublish = () => {
    // Publish logic
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden" style={{ backgroundColor: '#0F1115', fontFamily: 'Inter, sans-serif' }}>
      {/* Header */}
      <Header onSave={handleSave} onPublish={handlePublish} saved={saved} />

      {/* Main Layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />

        {/* Editor Panel */}
        <EditorPanel
          theme={theme}
          onThemeChange={handleThemeChange}
          activeSection={activeSection}
        />

        {/* Preview */}
        <PreviewPanel theme={theme} />
      </div>
    </div>
  );
}

export default App;
