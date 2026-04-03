export type ColorScheme = 'complementary' | 'analogous';

/** Tailwind 标准色阶步进值 */
const SCALE_STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const;

/**
 * 每个色阶对应的亮度值（从最亮到最暗）
 * 经过精心校准，与 Tailwind 默认色阶保持一致
 */
const LIGHTNESS_MAP: Record<number, number> = {
  50: 97,
  100: 94,
  200: 88,
  300: 78,
  400: 65,
  500: 50,
  600: 40,
  700: 32,
  800: 25,
  900: 18,
  950: 10,
};

/**
 * 每个色阶对应的饱和度值
 * 浅色调饱和度较低，中间色调饱和度最高
 */
const SATURATION_MAP: Record<number, number> = {
  50: 30,
  100: 40,
  200: 50,
  300: 55,
  400: 60,
  500: 70,
  600: 72,
  700: 65,
  800: 55,
  900: 50,
  950: 45,
};

export interface ColorScale {
  [step: number]: string;
}

export interface ThemeColorVars {
  [cssVar: string]: string;
}

/**
 * 将 HSL 值转换为 CSS hsl() 字符串
 */
export function hslToString(h: number, s: number, l: number): string {
  return `hsl(${Math.round(h)}, ${Math.round(s)}%, ${Math.round(l)}%)`;
}

/**
 * 获取互补色色相（色轮上的对面位置）
 */
export function getComplementaryHue(hue: number): number {
  return (hue + 180) % 360;
}

/**
 * 获取邻近色色相（色轮上的相邻位置）
 */
export function getAnalogousHue(hue: number): number {
  return (hue + 30) % 360;
}

/**
 * 根据所选配色方案获取主题色色相
 */
export function getPrimaryHue(surfaceHue: number, scheme: ColorScheme): number {
  switch (scheme) {
    case 'complementary':
      return getComplementaryHue(surfaceHue);
    case 'analogous':
      return getAnalogousHue(surfaceHue);
  }
}

/**
 * 为给定色相生成完整的色阶（50-950）
 */
export function generateColorScale(hue: number): ColorScale {
  const scale: ColorScale = {};
  for (const step of SCALE_STEPS) {
    scale[step] = hslToString(hue, SATURATION_MAP[step], LIGHTNESS_MAP[step]);
  }
  return scale;
}

/** 暗黑模式下的反转色阶步进值（50↔950, 100↔900, 以此类推） */
const REVERSED_STEPS = [...SCALE_STEPS].reverse();

/**
 * 生成 Surface 和 Primary 两套色阶的 CSS 变量映射
 * 在暗黑模式下，亮度值会被反转（50 号色获得 950 的亮度值，以此类推）
 * @param saturation 饱和度缩放因子（0-200），100 为原始值，50 为减半，150 为增加 50%
 */
export function generateThemeVars(surfaceHue: number, scheme: ColorScheme, isDark = false, saturation = 100): ThemeColorVars {
  const primaryHue = getPrimaryHue(surfaceHue, scheme);
  const vars: ThemeColorVars = {};

  const lightnessSource = isDark ? REVERSED_STEPS : SCALE_STEPS;
  const saturationSource = isDark ? REVERSED_STEPS : SCALE_STEPS;
  const satScale = saturation / 100;

  for (let i = 0; i < SCALE_STEPS.length; i++) {
    const step = SCALE_STEPS[i];
    const lStep = lightnessSource[i];
    const sStep = saturationSource[i];

    // 将预设饱和度乘以缩放因子，并限制在 0-100 范围内
    const scaledSat = Math.min(SATURATION_MAP[sStep] * satScale, 100);

    vars[`--color-surface-${step}`] = hslToString(surfaceHue, scaledSat, LIGHTNESS_MAP[lStep]);
    vars[`--color-primary-${step}`] = hslToString(primaryHue, scaledSat, LIGHTNESS_MAP[lStep]);
  }

  return vars;
}

/**
 * 根据鼠标/触摸位置相对于中心点计算色相角度
 */
export function getHueFromPosition(
  x: number,
  y: number,
  centerX: number,
  centerY: number
): number {
  const angle = Math.atan2(y - centerY, x - centerX);
  // 将弧度转换为角度，并调整为 0° 在顶部
  let hue = (angle * 180) / Math.PI + 90;
  if (hue < 0) hue += 360;
  return hue % 360;
}

/**
 * 判断一个点是否在色轮环形区域内
 */
export function isInRing(
  x: number,
  y: number,
  centerX: number,
  centerY: number,
  innerRadius: number,
  outerRadius: number
): boolean {
  const dist = Math.sqrt((x - centerX) ** 2 + (y - centerY) ** 2);
  return dist >= innerRadius && dist <= outerRadius;
}
