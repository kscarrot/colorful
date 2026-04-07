import { useState, useEffect } from 'react';
import { Paintbrush, Sun, Moon, FlaskConical } from 'lucide-react';
import { ThemePanel } from './components/ThemePanel';
import { ContentPreview } from './components/ContentPreview';
import { useThemeColor } from './hooks/useThemeColor';
import { ColorComparePage } from './pages/ColorComparePage';

type Page = 'home' | 'compare';

function getPageFromHash(): Page {
  return window.location.hash === '#/compare' ? 'compare' : 'home';
}

function App() {
  const { hue, scheme, isDark, saturation, setHue, setScheme, setSaturation, toggleDark } = useThemeColor();
  const [page, setPage] = useState<Page>(getPageFromHash);

  useEffect(() => {
    const onHashChange = () => setPage(getPageFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (p: Page) => {
    window.location.hash = p === 'compare' ? '#/compare' : '#/';
    setPage(p);
  };

  if (page === 'compare') {
    return <ColorComparePage onBack={() => navigateTo('home')} />;
  }

  return (
    <div className="min-h-screen bg-surface-50 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* 页面顶栏 */}
        <header className="text-center mb-8 relative">
          {/* 右侧按钮组 */}
          <div className="absolute right-0 top-0 flex items-center gap-2">
            {/* HSL vs OKLCH 对比入口 */}
            <button
              onClick={() => navigateTo('compare')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-surface-100 hover:bg-surface-200 border border-surface-200 text-surface-600 hover:text-surface-800 text-sm transition-all duration-200 cursor-pointer"
              title="HSL vs OKLCH 对比"
            >
              <FlaskConical className="w-4 h-4" />
              <span className="hidden sm:inline">HSL vs OKLCH</span>
            </button>

            {/* 暗黑模式切换按钮 */}
            <button
              onClick={toggleDark}
              className="p-2.5 rounded-xl bg-surface-100 hover:bg-surface-200 border border-surface-200 text-surface-600 hover:text-surface-800 transition-all duration-200 cursor-pointer"
              title={isDark ? '切换到亮色模式' : '切换到暗黑模式'}
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>

          <div className="inline-flex items-center gap-3 mb-2">
            <Paintbrush className="w-8 h-8 text-primary-500" />
            <h1 className="text-3xl sm:text-4xl font-bold text-surface-900">
              Colorful
            </h1>
          </div>
          <p className="text-surface-500 max-w-lg mx-auto">
            基于色轮的主题色设计工具 — 选取背景色相，自动生成和谐的主题配色方案
          </p>
        </header>

        {/* 主体内容：双列布局 */}
        <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-6 items-start">
          {/* 左侧：主题控制面板 */}
          <div className="lg:sticky lg:top-8">
            <ThemePanel
              hue={hue}
              scheme={scheme}
              isDark={isDark}
              saturation={saturation}
              onHueChange={setHue}
              onSchemeChange={setScheme}
              onSaturationChange={setSaturation}
              onToggleDark={toggleDark}
            />
          </div>

          {/* 右侧：内容预览区 */}
          <ContentPreview />
        </div>

        {/* 页脚 */}
        <footer className="mt-12 text-center text-sm text-surface-400 pb-8">
          Vite 6 + React 19 + Tailwind CSS 4 + Lucide Icons
        </footer>
      </div>
    </div>
  );
}

export default App;
