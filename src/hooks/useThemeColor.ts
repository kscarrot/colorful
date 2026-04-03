import { useState, useEffect, useCallback } from 'react';
import { generateThemeVars, getPrimaryHue, type ColorScheme, type ThemeColorVars } from '../utils/color';

export interface UseThemeColorReturn {
  hue: number;
  scheme: ColorScheme;
  primaryHue: number;
  isDark: boolean;
  saturation: number;
  setHue: (hue: number) => void;
  setScheme: (scheme: ColorScheme) => void;
  setSaturation: (saturation: number) => void;
  toggleDark: () => void;
}

export function useThemeColor(initialHue = 210, initialScheme: ColorScheme = 'complementary'): UseThemeColorReturn {
  const [hue, setHue] = useState(initialHue);
  const [scheme, setScheme] = useState<ColorScheme>(initialScheme);
  const [isDark, setIsDark] = useState(false);
  const [saturation, setSaturation] = useState(100);

  const applyTheme = useCallback((vars: ThemeColorVars) => {
    const root = document.documentElement;
    for (const [cssVar, value] of Object.entries(vars)) {
      root.style.setProperty(cssVar, value);
    }
  }, []);

  useEffect(() => {
    const vars = generateThemeVars(hue, scheme, isDark, saturation);
    applyTheme(vars);
  }, [hue, scheme, isDark, saturation, applyTheme]);

  const primaryHue = getPrimaryHue(hue, scheme);

  const toggleDark = useCallback(() => {
    setIsDark(prev => !prev);
  }, []);

  return { hue, scheme, primaryHue, isDark, saturation, setHue, setScheme, setSaturation, toggleDark };
}
