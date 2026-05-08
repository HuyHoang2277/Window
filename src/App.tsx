import { Dock } from './components/layout/Dock';
import { Background } from './components/layout/Background';
import { Sidebar } from './components/layout/Sidebar';
import { MainPanel } from './components/layout/MainPanel';
import { ThemeProvider } from './context/ThemeContext';

function App() {
  return (
    <ThemeProvider>
      <div className="relative min-h-screen overflow-hidden font-sans text-white">
        <Background />
        <Sidebar />
        <Dock />
        <MainPanel />
      </div>
    </ThemeProvider>
  );
}

export default App;