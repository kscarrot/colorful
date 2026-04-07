import { ArrowLeft } from 'lucide-react';

// ─── 色阶定义 ───────────────────────────────────────────────
// 均匀步进：0~100 每隔 10%，共 11 步（10 段）
const LINEAR_STEPS = Array.from({ length: 11 }, (_, i) => i * 10);

// Tailwind gray 色阶：white / 100~900 / black，共 11 个色块（10 段）
// 用真实 Tailwind className，由 CSS 决定颜色，不硬编码 hex
const TAILWIND_GRAY = [
  { label: 'white', className: 'bg-white',     dark: false },
  { label: '100',   className: 'bg-gray-100',  dark: false },
  { label: '200',   className: 'bg-gray-200',  dark: false },
  { label: '300',   className: 'bg-gray-300',  dark: false },
  { label: '400',   className: 'bg-gray-400',  dark: false },
  { label: '500',   className: 'bg-gray-500',  dark: true  },
  { label: '600',   className: 'bg-gray-600',  dark: true  },
  { label: '700',   className: 'bg-gray-700',  dark: true  },
  { label: '800',   className: 'bg-gray-800',  dark: true  },
  { label: '900',   className: 'bg-gray-900',  dark: true  },
  { label: 'black', className: 'bg-black',     dark: true  },
];

// Tailwind neutral 色阶：white / 100~900 / black
const TAILWIND_NEUTRAL = [
  { label: 'white', className: 'bg-white',        dark: false },
  { label: '100',   className: 'bg-neutral-100',  dark: false },
  { label: '200',   className: 'bg-neutral-200',  dark: false },
  { label: '300',   className: 'bg-neutral-300',  dark: false },
  { label: '400',   className: 'bg-neutral-400',  dark: false },
  { label: '500',   className: 'bg-neutral-500',  dark: true  },
  { label: '600',   className: 'bg-neutral-600',  dark: true  },
  { label: '700',   className: 'bg-neutral-700',  dark: true  },
  { label: '800',   className: 'bg-neutral-800',  dark: true  },
  { label: '900',   className: 'bg-neutral-900',  dark: true  },
  { label: 'black', className: 'bg-black',        dark: true  },
];

// ─── 颜色生成 ───────────────────────────────────────────────
function hslColor(l: number) {
  return `hsl(0 0% ${l}%)`;
}
function oklchColor(l: number) {
  return `oklch(${(l / 100).toFixed(4)} 0 0)`;
}

// ─── Swatch：HSL / OKLCH 用 ─────────────────────────────────
interface SwatchProps {
  color: string;
  lightness: number;
  label: string;
}

function Swatch({ color, lightness, label }: SwatchProps) {
  const isDark = lightness < 52;
  const textColor   = isDark ? 'rgba(255,255,255,0.65)' : 'rgba(0,0,0,0.40)';
  const borderColor = isDark ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.07)';
  return (
    <div style={{ flex: '1 1 0', minWidth: 0 }}>
      <div
        title={label}
        style={{
          background: color,
          border: `1px solid ${borderColor}`,
          borderRadius: '10px',
          width: '100%',
          aspectRatio: '1 / 1',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <span style={{ fontSize: '10px', color: textColor, fontVariantNumeric: 'tabular-nums', lineHeight: 1 }}>
          {lightness}
        </span>
      </div>
    </div>
  );
}

// ─── Swatch：Tailwind className 用 ─────────────────────────
interface TwSwatchProps {
  label: string;
  className: string;
  dark: boolean;
}

function TwSwatch({ label, className, dark }: TwSwatchProps) {
  const textColor   = dark ? 'rgba(255,255,255,0.65)' : 'rgba(0,0,0,0.40)';
  const borderColor = dark ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.07)';
  return (
    <div style={{ flex: '1 1 0', minWidth: 0 }}>
      <div
        title={`bg-gray-${label}`}
        className={className}
        style={{
          border: `1px solid ${borderColor}`,
          borderRadius: '10px',
          width: '100%',
          aspectRatio: '1 / 1',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <span style={{ fontSize: '9px', color: textColor, lineHeight: 1 }}>
          {label}
        </span>
      </div>
    </div>
  );
}

// ─── 色带行：HSL / OKLCH ─────────────────────────────────────
interface SwatchRowProps {
  steps: number[];
  colorFn: (l: number) => string;
  labelFn: (l: number) => string;
  badge: React.ReactNode;
}

function SwatchRow({ steps, colorFn, labelFn, badge }: SwatchRowProps) {
  return (
    <div className="px-5 py-3">
      <div className="flex items-center gap-2 mb-2">{badge}</div>
      <div className="flex gap-1">
        {steps.map((l) => (
          <Swatch key={l} color={colorFn(l)} lightness={l} label={labelFn(l)} />
        ))}
      </div>
    </div>
  );
}

// ─── 色带行：Tailwind 系列通用 ───────────────────────────────
type TwScale = { label: string; className: string; dark: boolean }[];

interface TwSwatchRowProps {
  scale: TwScale;
  badge: React.ReactNode;
}

function TwSwatchRow({ scale, badge }: TwSwatchRowProps) {
  return (
    <div className="px-5 py-3">
      <div className="flex items-center gap-2 mb-2">{badge}</div>
      <div className="flex gap-1">
        {scale.map(({ label, className, dark }) => (
          <TwSwatch key={label} label={label} className={className} dark={dark} />
        ))}
      </div>
    </div>
  );
}

// ─── 渐变条 ──────────────────────────────────────────────────
interface GradientBarProps {
  steps: number[];
  colorFn: (l: number) => string;
  label: string;
  labelColor: string;
}

function GradientBar({ steps, colorFn, label, labelColor }: GradientBarProps) {
  const sorted = [...steps].sort((a, b) => a - b);
  return (
    <div>
      <p className="text-[10px] font-semibold mb-1 tracking-wide uppercase" style={{ color: labelColor }}>{label}</p>
      <div
        className="h-4 rounded"
        style={{ background: `linear-gradient(to right, ${sorted.map(colorFn).join(', ')})` }}
      />
    </div>
  );
}

// ─── 刻度尺 ──────────────────────────────────────────────────
function ScaleRuler({ steps }: { steps: number[] }) {
  return (
    <div className="flex gap-1 px-5 pb-1">
      {steps.map((l) => (
        <div key={l} className="flex justify-center" style={{ flex: '1 1 0', minWidth: 0 }}>
          <span className="text-[9px] text-surface-300 tabular-nums">{l}</span>
        </div>
      ))}
    </div>
  );
}

function TwScaleRuler({ scale }: { scale: TwScale }) {
  return (
    <div className="flex gap-1 px-5 pb-1">
      {scale.map(({ label }) => (
        <div key={label} className="flex justify-center" style={{ flex: '1 1 0', minWidth: 0 }}>
          <span className="text-[9px] text-surface-300 truncate text-center">{label}</span>
        </div>
      ))}
    </div>
  );
}

// ─── 主页面 ──────────────────────────────────────────────────
interface ColorComparePageProps {
  onBack: () => void;
}

export function ColorComparePage({ onBack }: ColorComparePageProps) {
  const stepsDesc = [...LINEAR_STEPS].reverse();

  return (
    <div className="min-h-screen bg-surface-50 transition-colors duration-300">
      <div className="max-w-3xl mx-auto px-4 py-5 sm:px-6">

        {/* 顶栏 */}
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-sm text-surface-600 hover:text-surface-900 hover:bg-surface-100 border border-surface-200 transition-all duration-200 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            返回
          </button>
          <div>
            <h1 className="text-lg font-bold text-surface-900 leading-tight">HSL vs OKLCH vs Tailwind</h1>
            <p className="text-xs text-surface-400">灰阶亮度对比 · 10 段均匀步进 + Tailwind Gray / Neutral</p>
          </div>
        </div>

        {/* 对比卡片 */}
        <div className="bg-surface-100/60 backdrop-blur-sm rounded-2xl border border-surface-200 shadow-sm overflow-hidden">

          {/* 渐变预览区 */}
          <div className="px-5 pt-4 pb-3 border-b border-surface-200/80 grid grid-cols-2 gap-x-4 gap-y-2">
            <GradientBar steps={LINEAR_STEPS} colorFn={hslColor}   label="HSL"   labelColor="#3b82f6" />
            <GradientBar steps={LINEAR_STEPS} colorFn={oklchColor} label="OKLCH" labelColor="#8b5cf6" />
          </div>

          {/* HSL 行 */}
          <SwatchRow
            steps={stepsDesc}
            colorFn={hslColor}
            labelFn={(l) => `hsl(0 0% ${l}%)`}
            badge={<span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-700 tracking-wider uppercase">HSL</span>}
          />

          {/* OKLCH 行 */}
          <SwatchRow
            steps={stepsDesc}
            colorFn={oklchColor}
            labelFn={(l) => `oklch(${(l / 100).toFixed(3)} 0 0)`}
            badge={<span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-violet-100 text-violet-700 tracking-wider uppercase">OKLCH</span>}
          />

          <ScaleRuler steps={stepsDesc} />

          {/* 分隔 */}
          <div className="mx-5 border-t border-surface-200/70" />

          {/* Tailwind Gray 行 */}
          <TwSwatchRow
            scale={TAILWIND_GRAY}
            badge={<span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-gray-100 text-gray-600 tracking-wider uppercase">Gray</span>}
          />
          <TwScaleRuler scale={TAILWIND_GRAY} />

          {/* Tailwind Neutral 行 */}
          <TwSwatchRow
            scale={TAILWIND_NEUTRAL}
            badge={<span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-neutral-100 text-neutral-600 tracking-wider uppercase">Neutral</span>}
          />
          <TwScaleRuler scale={TAILWIND_NEUTRAL} />

          {/* 说明 */}
          <div className="px-5 py-3 bg-surface-50/80 border-t border-surface-200">
            <p className="text-[11px] text-surface-400 leading-relaxed">
              <span className="text-blue-500 font-medium">HSL</span> 中段视觉跳跃不均；
              <span className="text-violet-500 font-medium"> OKLCH</span> 感知更均匀；
              <span className="text-gray-500 font-medium"> Tailwind Gray</span> 含微蓝色调，<span className="text-neutral-500 font-medium">Neutral</span> 为纯中性灰，两者均采用手工调校的非线性分布。
            </p>
          </div>
        </div>

        <footer className="mt-4 text-center text-[10px] text-surface-300 pb-4">
          HSL vs OKLCH vs Tailwind Gray / Neutral · Colorful
        </footer>
      </div>
    </div>
  );
}
