import { ChevronDown } from 'lucide-react';
import { type ColorScheme, hslToString, getPrimaryHue } from '../utils/color';

interface SchemeSelectorProps {
  hue: number;
  scheme: ColorScheme;
  onSchemeChange: (scheme: ColorScheme) => void;
}

const SCHEME_OPTIONS: { value: ColorScheme; label: string; description: string }[] = [
  { value: 'complementary', label: '互补色', description: '色轮对面 (H+180°)' },
  { value: 'analogous', label: '邻近色', description: '色轮相邻 (H+30°)' },
];

export function SchemeSelector({ hue, scheme, onSchemeChange }: SchemeSelectorProps) {
  const primaryHue = getPrimaryHue(hue, scheme);

  return (
    <div className="flex flex-col gap-3">
      {/* 下拉选择器 */}
      <div className="relative">
        <label className="block text-xs font-medium text-surface-500 mb-1.5">
          配色方案
        </label>
        <div className="relative">
          <select
            value={scheme}
            onChange={(e) => onSchemeChange(e.target.value as ColorScheme)}
            className="w-full appearance-none bg-surface-50/80 border border-surface-300 rounded-lg px-3 py-2 pr-8 text-sm text-surface-800 cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-primary-400 transition-colors"
          >
            {SCHEME_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label} — {opt.description}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400 pointer-events-none" />
        </div>
      </div>

      {/* 颜色预览色块 */}
      <div className="grid grid-cols-2 gap-2">
        <div className="flex flex-col items-center gap-1.5">
          <div
            className="w-full h-10 rounded-lg border border-surface-200 shadow-sm transition-colors duration-300"
            style={{ backgroundColor: hslToString(hue, 70, 50) }}
          />
          <span className="text-xs text-surface-500">背景色 (Surface)</span>
        </div>
        <div className="flex flex-col items-center gap-1.5">
          <div
            className="w-full h-10 rounded-lg border border-surface-200 shadow-sm transition-colors duration-300"
            style={{ backgroundColor: hslToString(primaryHue, 70, 50) }}
          />
          <span className="text-xs text-surface-500">主题色 (Primary)</span>
        </div>
      </div>

      {/* 完整色阶预览 */}
      <div className="space-y-2">
        <div>
          <p className="text-xs text-surface-500 mb-1">Surface 色阶</p>
          <div className="flex rounded-lg overflow-hidden h-6">
            {[50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map((step) => (
              <div
                key={step}
                className="flex-1 transition-colors duration-300"
                style={{ backgroundColor: `var(--color-surface-${step})` }}
                title={`surface-${step}`}
              />
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs text-surface-500 mb-1">Primary 色阶</p>
          <div className="flex rounded-lg overflow-hidden h-6">
            {[50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map((step) => (
              <div
                key={step}
                className="flex-1 transition-colors duration-300"
                style={{ backgroundColor: `var(--color-primary-${step})` }}
                title={`primary-${step}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
