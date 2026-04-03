import { useState, useCallback } from 'react';
import { Copy, Check } from 'lucide-react';

const SCALE_STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

interface ColorSwatchGridProps {
  label: string;
  colorName: 'surface' | 'primary';
}

/**
 * 解析 CSS hsl() 字符串，返回 h、s、l 值
 */
function parseHsl(hslStr: string): { h: number; s: number; l: number } | null {
  const match = hslStr.match(/hsl\((\d+),\s*(\d+)%,\s*(\d+)%\)/);
  if (!match) return null;
  return { h: parseInt(match[1]), s: parseInt(match[2]), l: parseInt(match[3]) };
}

/**
 * 将 HSL 颜色值转换为 RGB 颜色值
 */
function hslToRgb(h: number, s: number, l: number): { r: number; g: number; b: number } {
  s /= 100;
  l /= 100;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    return l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
  };
  return {
    r: Math.round(f(0) * 255),
    g: Math.round(f(8) * 255),
    b: Math.round(f(4) * 255),
  };
}

function rgbToHex(r: number, g: number, b: number): string {
  return `#${[r, g, b].map(v => v.toString(16).padStart(2, '0')).join('')}`;
}

interface SwatchInfo {
  hsl: string;
  rgb: string;
  hex: string;
}

function getSwatchInfo(colorName: string, step: number): SwatchInfo | null {
  const cssVar = `--color-${colorName}-${step}`;
  const value = getComputedStyle(document.documentElement).getPropertyValue(cssVar).trim();
  if (!value) return null;

  const parsed = parseHsl(value);
  if (!parsed) return null;

  const { h, s, l } = parsed;
  const { r, g, b } = hslToRgb(h, s, l);

  return {
    hsl: `hsl(${h}, ${s}%, ${l}%)`,
    rgb: `rgb(${r}, ${g}, ${b})`,
    hex: rgbToHex(r, g, b),
  };
}

function ColorSwatch({ colorName, step }: { colorName: string; step: number }) {
  const [info, setInfo] = useState<SwatchInfo | null>(null);
  const [showTooltip, setShowTooltip] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleMouseEnter = useCallback(() => {
    const swatchInfo = getSwatchInfo(colorName, step);
    setInfo(swatchInfo);
    setShowTooltip(true);
  }, [colorName, step]);

  const handleMouseLeave = useCallback(() => {
    setShowTooltip(false);
    setCopied(false);
  }, []);

  const handleClick = useCallback(async () => {
    const swatchInfo = getSwatchInfo(colorName, step);
    if (swatchInfo) {
      await navigator.clipboard.writeText(swatchInfo.hex);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  }, [colorName, step]);

  const isLight = step <= 300;

  return (
    <div className="relative group">
      <button
        className="w-full aspect-square rounded-xl border border-surface-200/50 transition-all duration-200 hover:scale-110 hover:shadow-lg hover:z-10 cursor-pointer relative"
        style={{ backgroundColor: `var(--color-${colorName}-${step})` }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        title={`${colorName}-${step}`}
      >
        <span className={`text-xs font-medium ${isLight ? 'text-surface-700' : 'text-surface-100'}`}>
          {step}
        </span>
        {copied ? (
          <Check className={`w-3.5 h-3.5 absolute bottom-1 right-1 ${isLight ? 'text-surface-600' : 'text-surface-200'}`} />
        ) : (
          <Copy className={`w-3 h-3 absolute bottom-1 right-1 opacity-0 group-hover:opacity-60 transition-opacity ${isLight ? 'text-surface-600' : 'text-surface-200'}`} />
        )}
      </button>

      {/* 悬停提示框 */}
      {showTooltip && info && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-50 pointer-events-none">
          <div className="bg-surface-900 text-surface-100 text-xs rounded-lg px-3 py-2 whitespace-nowrap shadow-xl">
            <div className="font-semibold mb-1">{colorName}-{step}</div>
            <div className="space-y-0.5 text-surface-300">
              <div>HEX: {info.hex}</div>
              <div>RGB: {info.rgb}</div>
              <div>HSL: {info.hsl}</div>
            </div>
            <div className="text-surface-400 mt-1 text-[10px]">点击复制 HEX</div>
            {/* 箭头指示器 */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-surface-900" />
          </div>
        </div>
      )}
    </div>
  );
}

export function ColorSwatchGrid({ label, colorName }: ColorSwatchGridProps) {
  return (
    <div className="bg-surface-100/60 backdrop-blur-sm rounded-2xl border border-surface-200 p-5 shadow-sm transition-colors duration-300">
      <h3 className="text-sm font-semibold text-surface-700 mb-3">{label}</h3>
      <div className="grid grid-cols-11 gap-1.5">
        {SCALE_STEPS.map((step) => (
          <ColorSwatch key={step} colorName={colorName} step={step} />
        ))}
      </div>
    </div>
  );
}
