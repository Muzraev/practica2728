import { generateRandomColor, hexToRgb, rgbToHex } from './colorUtils'

// Генерация аналогичной палитры
export function generateAnalogousPalette(baseColor, count = 5) {
  const colors = [baseColor]
  const step = 30 // градусы в цветовом круге
  
  for (let i = 1; i < count; i++) {
    const color = rotateHue(baseColor, step * i)
    colors.push(color)
  }
  
  return colors
}

// Генерация монохромной палитры
export function generateMonochromaticPalette(baseColor, count = 5) {
  const colors = []
  const step = 100 / (count + 1)
  
  for (let i = 1; i <= count; i++) {
    const lightness = Math.min(95, Math.max(5, i * step))
    const color = adjustLightness(baseColor, lightness)
    colors.push(color)
  }
  
  return colors
}

// Генерация триады
export function generateTriadicPalette(baseColor, count = 5) {
  const colors = [baseColor]
  const step = 120 // 120 градусов для триады
  
  for (let i = 1; i < count; i++) {
    const color = rotateHue(baseColor, step * i)
    colors.push(color)
  }
  
  return colors
}

// Генерация комплементарной палитры
export function generateComplementaryPalette(baseColor, count = 5) {
  const colors = [baseColor]
  const complementary = rotateHue(baseColor, 180)
  colors.push(complementary)
  
  // Добавляем дополнительные цвета
  for (let i = 2; i < count; i++) {
    const color = rotateHue(baseColor, 30 * i)
    colors.push(color)
  }
  
  return colors.slice(0, count)
}

// Генерация палитры по настроению
export function generateMoodPalette(mood, count = 5) {
  const moodPalettes = {
    calm: ['#667eea', '#764ba2', '#6B8DD6', '#8E37D7', '#4A5699'],
    energetic: ['#FF416C', '#FF4B2B', '#FF9966', '#FF5E62', '#FF9966'],
    professional: ['#2C3E50', '#34495E', '#7F8C8D', '#BDC3C7', '#ECF0F1'],
    playful: ['#FF9A9E', '#FAD0C4', '#FBC2EB', '#A6C1EE', '#D4FC79'],
    elegant: ['#8A2387', '#F27121', '#E94057', '#FFD89B', '#19547B'],
    nature: ['#134E5E', '#71B280', '#3CA55C', '#B5AC49', '#C9D6FF']
  }
  
  const palette = moodPalettes[mood] || moodPalettes.calm
  return palette.slice(0, count)
}

// Вращение оттенка в цветовом круге
export function rotateHue(hex, degrees) {
  // Конвертируем HEX в HSL
  let { h, s, l } = hexToHsl(hex)
  
  // Вращаем оттенок
  h = (h + degrees) % 360
  if (h < 0) h += 360
  
  // Конвертируем обратно в HEX
  return hslToHex(h, s, l)
}

// Настройка светлоты
export function adjustLightness(hex, lightness) {
  let { h, s, l } = hexToHsl(hex)
  l = Math.min(100, Math.max(0, lightness))
  return hslToHex(h, s, l)
}

// Конвертация HEX в HSL
export function hexToHsl(hex) {
  // Убираем # если есть
  hex = hex.replace('#', '')
  
  // Конвертируем HEX в RGB
  let r = parseInt(hex.substr(0, 2), 16) / 255
  let g = parseInt(hex.substr(2, 2), 16) / 255
  let b = parseInt(hex.substr(4, 2), 16) / 255
  
  // Находим min, max, chroma
  let max = Math.max(r, g, b)
  let min = Math.min(r, g, b)
  let chroma = max - min
  
  let h = 0
  let s = 0
  let l = (max + min) / 2
  
  if (chroma !== 0) {
    switch (max) {
      case r:
        h = ((g - b) / chroma) % 6
        break
      case g:
        h = (b - r) / chroma + 2
        break
      case b:
        h = (r - g) / chroma + 4
        break
    }
    
    h *= 60
    if (h < 0) h += 360
    
    s = chroma / (1 - Math.abs(2 * l - 1))
  }
  
  // Конвертируем в проценты
  s *= 100
  l *= 100
  
  return { h: Math.round(h), s: Math.round(s), l: Math.round(l) }
}

// Конвертация HSL в HEX
export function hslToHex(h, s, l) {
  s /= 100
  l /= 100
  
  const c = (1 - Math.abs(2 * l - 1)) * s
  const x = c * (1 - Math.abs((h / 60) % 2 - 1))
  const m = l - c / 2
  
  let r = 0
  let g = 0
  let b = 0
  
  if (h >= 0 && h < 60) {
    r = c; g = x; b = 0
  } else if (h >= 60 && h < 120) {
    r = x; g = c; b = 0
  } else if (h >= 120 && h < 180) {
    r = 0; g = c; b = x
  } else if (h >= 180 && h < 240) {
    r = 0; g = x; b = c
  } else if (h >= 240 && h < 300) {
    r = x; g = 0; b = c
  } else if (h >= 300 && h < 360) {
    r = c; g = 0; b = x
  }
  
  r = Math.round((r + m) * 255)
  g = Math.round((g + m) * 255)
  b = Math.round((b + m) * 255)
  
  return rgbToHex(r, g, b)
}

// Получение противоположного цвета
export function getComplementaryColor(hex) {
  return rotateHue(hex, 180)
}

// Проверка доступности цвета (WCAG)
export function checkContrast(color1, color2) {
  const luminance1 = getLuminance(color1)
  const luminance2 = getLuminance(color2)
  
  const contrast = luminance1 > luminance2 
    ? (luminance1 + 0.05) / (luminance2 + 0.05)
    : (luminance2 + 0.05) / (luminance1 + 0.05)
  
  return {
    ratio: Math.round(contrast * 100) / 100,
    passesAA: contrast >= 4.5,
    passesAAA: contrast >= 7,
    level: contrast >= 7 ? 'AAA' : contrast >= 4.5 ? 'AA' : 'Fail'
  }
}

// Расчет светлоты цвета
export function getLuminance(hex) {
  const rgb = hexToRgb(hex)
  
  const [r, g, b] = Object.values(rgb).map(value => {
    const c = value / 255
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
  })
  
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

// Генерация случайной палитры
export function generatePalette(count = 5) {
  const colors = []
  for (let i = 0; i < count; i++) {
    colors.push(generateRandomColor())
  }
  return colors
}

// Проверка гармоничности палитры
export function checkPaletteHarmony(colors) {
  if (colors.length < 2) return { score: 100, message: 'Недостаточно цветов' }
  
  let score = 0
  const contrasts = []
  
  // Проверяем контраст между всеми парами цветов
  for (let i = 0; i < colors.length; i++) {
    for (let j = i + 1; j < colors.length; j++) {
      const contrast = checkContrast(colors[i], colors[j])
      contrasts.push(contrast)
      
      if (contrast.passesAA) score += 20
      if (contrast.passesAAA) score += 10
    }
  }
  
  // Нормализуем счет
  score = Math.min(100, Math.round(score / (colors.length * (colors.length - 1) / 2)))
  
  return {
    score,
    contrasts,
    message: score >= 70 ? 'Отличная гармония' : 
             score >= 50 ? 'Хорошая гармония' : 
             score >= 30 ? 'Средняя гармония' : 'Низкая гармония'
  }
}