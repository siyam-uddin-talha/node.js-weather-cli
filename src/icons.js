export const weatherIcons = {
  clear: [
    '    \\   /   ',
    '     .-.    ',
    '  ‒ (   ) ‒ ',
    '     `-\'    ',
    '    /   \\   ',
  ],
  partlyCloudy: [
    '   \\  /     ',
    ' _ /"".-.   ',
    '   \\_(   ). ',
    '   /(___(__))',
    '            ',
  ],
  cloudy: [
    '            ',
    '     .--.   ',
    '  .-(    ). ',
    ' (___.__)__)',
    '            ',
  ],
  rain: [
    '     .-.    ',
    '    (   ).  ',
    '   (___(__))',
    '  ‚ʻ‚ʻ‚ʻ‚ʻ  ',
    '  ‚ʻ‚ʻ‚ʻ‚ʻ  ',
  ],
  snow: [
    '     .-.    ',
    '    (   ).  ',
    '   (___(__))',
    '   * * * *  ',
    '  * * * *   ',
  ],
  thunder: [
    '     .-.    ',
    '    (   ).  ',
    '   (___(__))',
    '    ⚡ ⚡    ',
    '      ⚡     ',
  ],
  fog: [
    '            ',
    ' _ - _ - _  ',
    '  _ - _ - _ ',
    ' _ - _ - _  ',
    '            ',
  ]
}

export function getWeatherInfo(code) {
  if (code === 0)              return { icon: 'clear',        label: 'Clear Sky' }
  if (code <= 2)               return { icon: 'partlyCloudy', label: 'Partly Cloudy' }
  if (code === 3)              return { icon: 'cloudy',       label: 'Overcast' }
  if (code >= 45 && code <= 49) return { icon: 'fog',         label: 'Foggy' }
  if (code >= 51 && code <= 67) return { icon: 'rain',        label: 'Rain' }
  if (code >= 71 && code <= 77) return { icon: 'snow',        label: 'Snow' }
  if (code >= 80 && code <= 82) return { icon: 'rain',        label: 'Showers' }
  if (code >= 95)              return { icon: 'thunder',     label: 'Thunderstorm' }
  return { icon: 'cloudy', label: 'Unknown' }
}
