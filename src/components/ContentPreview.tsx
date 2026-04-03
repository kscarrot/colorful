import {
  Sparkles,
  Sun,
  Moon,
  Heart,
  Star,
  Zap,
  Bell,
  Shield,
  Globe,
  Layout,
  Type,
  Info,
} from 'lucide-react';
import { ColorSwatchGrid } from './ColorSwatchGrid';

export function ContentPreview() {
  return (
    <div className="flex flex-col gap-5">
      {/* 色阶色板展示 */}
      <ColorSwatchGrid label="Surface 色阶 (背景色)" colorName="surface" />
      <ColorSwatchGrid label="Primary 色阶 (主题色)" colorName="primary" />

      {/* 标题卡片 */}
      <div className="bg-surface-100/60 backdrop-blur-sm rounded-2xl border border-surface-200 p-6 shadow-sm transition-colors duration-300">
        <div className="flex items-center gap-3 mb-3">
          <Sparkles className="w-6 h-6 text-primary-500" />
          <h1 className="text-2xl font-bold text-primary-600">
            Colorful 主题设计
          </h1>
        </div>
        <p className="text-surface-700 leading-relaxed">
          通过色轮选择背景色相，并使用互补色或邻近色方案自动生成主题色。
          所有颜色均基于 HSL 色彩模型计算，确保色彩和谐统一。
        </p>
      </div>

      {/* 内容卡片网格 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* 卡片 1 - 排版层级 */}
        <div className="bg-surface-100 rounded-xl border border-surface-200 p-5 transition-colors duration-300">
          <div className="flex items-center gap-2 mb-3">
            <Type className="w-5 h-5 text-primary-500" />
            <h3 className="font-semibold text-surface-800">排版层级</h3>
          </div>
          <div className="space-y-2">
            <p className="text-lg font-semibold text-surface-900">标题文字 Heading</p>
            <p className="text-surface-700">正文内容 Body Text — 这是一段示例正文，展示了正文文字在当前主题下的呈现效果。</p>
            <p className="text-sm text-surface-400">提示文字 Caption — 辅助说明信息</p>
          </div>
        </div>

        {/* 卡片 2 - 主题色展示 */}
        <div className="bg-primary-50 rounded-xl border border-primary-200 p-5 transition-colors duration-300">
          <div className="flex items-center gap-2 mb-3">
            <Star className="w-5 h-5 text-primary-500" />
            <h3 className="font-semibold text-primary-700">主题色展示</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="bg-primary-500 text-white text-xs px-3 py-1 rounded-full">
              Primary 500
            </span>
            <span className="bg-primary-600 text-white text-xs px-3 py-1 rounded-full">
              Primary 600
            </span>
            <span className="bg-primary-100 text-primary-700 text-xs px-3 py-1 rounded-full">
              Primary 100
            </span>
            <span className="bg-primary-200 text-primary-800 text-xs px-3 py-1 rounded-full">
              Primary 200
            </span>
          </div>
          <p className="text-sm text-primary-600 mt-3">
            主题色可用于按钮、链接、强调元素等交互组件。
          </p>
        </div>

        {/* 卡片 3 - 背景色阶展示 */}
        <div className="bg-surface-50 rounded-xl border border-surface-200 p-5 transition-colors duration-300">
          <div className="flex items-center gap-2 mb-3">
            <Layout className="w-5 h-5 text-primary-500" />
            <h3 className="font-semibold text-surface-800">背景色阶</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="bg-surface-100 text-surface-700 text-xs px-3 py-1 rounded-full border border-surface-200">
              Surface 100
            </span>
            <span className="bg-surface-200 text-surface-700 text-xs px-3 py-1 rounded-full">
              Surface 200
            </span>
            <span className="bg-surface-300 text-surface-800 text-xs px-3 py-1 rounded-full">
              Surface 300
            </span>
            <span className="bg-surface-800 text-surface-100 text-xs px-3 py-1 rounded-full">
              Surface 800
            </span>
          </div>
          <p className="text-sm text-surface-500 mt-3">
            背景色阶用于构建视觉层次，从浅到深依次表达不同的内容层级。
          </p>
        </div>

        {/* 卡片 4 - 提示信息 */}
        <div className="bg-surface-100/60 backdrop-blur-sm rounded-xl border border-surface-200 p-5 transition-colors duration-300">
          <div className="flex items-center gap-2 mb-3">
            <Info className="w-5 h-5 text-primary-400" />
            <h3 className="font-semibold text-surface-800">提示信息</h3>
          </div>
          <div className="bg-primary-50 border border-primary-200 rounded-lg p-3 transition-colors duration-300">
            <p className="text-sm text-primary-700">
              拖动色轮选择色相，切换下拉菜单选择互补色或邻近色方案，页面上所有颜色将实时更新。
            </p>
          </div>
        </div>
      </div>

      {/* 图标展示网格 */}
      <div className="bg-surface-100/60 backdrop-blur-sm rounded-2xl border border-surface-200 p-6 shadow-sm transition-colors duration-300">
        <div className="flex items-center gap-2 mb-4">
          <Globe className="w-5 h-5 text-primary-500" />
          <h3 className="font-semibold text-surface-800">图标展示</h3>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
          {[
            { Icon: Sun, name: 'Sun' },
            { Icon: Moon, name: 'Moon' },
            { Icon: Heart, name: 'Heart' },
            { Icon: Star, name: 'Star' },
            { Icon: Zap, name: 'Zap' },
            { Icon: Bell, name: 'Bell' },
            { Icon: Shield, name: 'Shield' },
            { Icon: Globe, name: 'Globe' },
            { Icon: Sparkles, name: 'Sparkles' },
            { Icon: Layout, name: 'Layout' },
            { Icon: Type, name: 'Type' },
            { Icon: Info, name: 'Info' },
          ].map(({ Icon, name }) => (
            <div
              key={name}
              className="flex flex-col items-center gap-2 p-3 rounded-xl bg-surface-50 hover:bg-primary-50 border border-transparent hover:border-primary-200 transition-all duration-200 cursor-default"
            >
              <Icon className="w-6 h-6 text-primary-500" />
              <span className="text-xs text-surface-500">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
