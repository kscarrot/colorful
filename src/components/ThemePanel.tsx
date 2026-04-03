import { Palette, Sun, Moon, Droplets } from 'lucide-react';
import { ColorWheel } from './ColorWheel';
import { SchemeSelector } from './SchemeSelector';
import { type ColorScheme } from '../utils/color';

interface ThemePanelProps {
  hue: number;
  scheme: ColorScheme;
  isDark: boolean;
  saturation: number;
  onHueChange: (hue: number) => void;
  onSchemeChange: (scheme: ColorScheme) => void;
  onSaturationChange: (saturation: number) => void;
  onToggleDark: () => void;
}

export function ThemePanel({ hue, scheme, isDark, saturation, onHueChange, onSchemeChange, onSaturationChange, onToggleDark }: ThemePanelProps) {
  return (
    <div className="bg-surface-100/60 backdrop-blur-sm rounded-2xl border border-surface-200 p-6 shadow-sm transition-colors duration-300">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <Palette className="w-5 h-5 text-primary-500" />
          <h2 className="text-lg font-semibold text-surface-800">主题色设置</h2>
        </div>
        <button
          onClick={onToggleDark}
          className="p-2 rounded-lg bg-surface-200/60 hover:bg-surface-300/60 text-surface-600 hover:text-surface-800 transition-all duration-200 cursor-pointer"
          title={isDark ? '切换到亮色模式' : '切换到暗黑模式'}
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>

      <div className="flex flex-col items-center gap-6">
        <ColorWheel hue={hue} onHueChange={onHueChange} />

        {/* 彩度调整滑条 */}
        <div className="w-full">
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-1.5">
              <Droplets className="w-4 h-4 text-primary-500" />
              <label className="text-xs font-medium text-surface-500">彩度</label>
            </div>
            <span className="text-xs font-mono text-surface-500">{saturation}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={200}
            step={1}
            value={saturation}
            onChange={(e) => onSaturationChange(Number(e.target.value))}
            className="w-full h-2 bg-surface-200 rounded-lg appearance-none cursor-pointer accent-primary-500"
          />
          <div className="flex justify-between text-[10px] text-surface-400 mt-1">
            <span>灰调</span>
            <span>标准</span>
            <span>鲜艳</span>
          </div>
        </div>

        <div className="w-full">
          <SchemeSelector hue={hue} scheme={scheme} onSchemeChange={onSchemeChange} />
        </div>
      </div>
    </div>
  );
}
