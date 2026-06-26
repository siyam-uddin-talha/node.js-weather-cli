import chalk from 'chalk'
import { weatherIcons, getWeatherInfo } from './icons.js'

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const COL_WIDTH = 16

function padCenter(str, width) {
  const clean = str.replace(/\u001b\[[0-9;]*m/g, '')
  const pad = Math.max(0, width - clean.length)
  const left = Math.floor(pad / 2)
  const right = pad - left
  return ' '.repeat(left) + str + ' '.repeat(right)
}

function getDayLabel(dateStr) {
  const d = new Date(dateStr)
  return DAYS[d.getDay()]
}

function tempColor(temp) {
  if (temp >= 35) return chalk.red.bold(temp + '°')
  if (temp >= 25) return chalk.yellow(temp + '°')
  if (temp >= 15) return chalk.green(temp + '°')
  if (temp >= 5)  return chalk.cyan(temp + '°')
  return chalk.blue.bold(temp + '°')
}

export function renderForecast(location, days) {
  const divider = '─'.repeat(COL_WIDTH)
  const topBorder    = '┌' + days.map(() => divider).join('┬') + '┐'
  const midBorder    = '├' + days.map(() => divider).join('┼') + '┤'
  const bottomBorder = '└' + days.map(() => divider).join('┴') + '┘'

  console.log()
  console.log(chalk.bold.white(`  📍 ${location}`))
  console.log()
  console.log(chalk.gray(topBorder))

  const dayRow = '│' + days.map(d =>
    padCenter(chalk.bold.white(getDayLabel(d.date)), COL_WIDTH)
  ).join('│') + '│'
  console.log(dayRow)

  const dateRow = '│' + days.map(d =>
    padCenter(chalk.gray(d.date.slice(5)), COL_WIDTH)
  ).join('│') + '│'
  console.log(dateRow)

  console.log(chalk.gray(midBorder))

  for (let line = 0; line < 5; line++) {
    const iconRow = '│' + days.map(d => {
      const { icon } = getWeatherInfo(d.code)
      const iconLine = weatherIcons[icon][line]
      return padCenter(chalk.yellow(iconLine), COL_WIDTH)
    }).join('│') + '│'
    console.log(iconRow)
  }

  console.log(chalk.gray(midBorder))

  const labelRow = '│' + days.map(d => {
    const { label } = getWeatherInfo(d.code)
    return padCenter(chalk.cyan(label), COL_WIDTH)
  }).join('│') + '│'
  console.log(labelRow)

  const tempRow = '│' + days.map(d => {
    const hi = tempColor(d.tempMax)
    const lo = chalk.gray(d.tempMin + '°')
    return padCenter(`${hi} / ${lo}`, COL_WIDTH + 10)
  }).join('│') + '│'
  console.log(tempRow)

  const rainRow = '│' + days.map(d =>
    padCenter(chalk.blue(`💧 ${d.rain}mm`), COL_WIDTH)
  ).join('│') + '│'
  console.log(rainRow)

  const windRow = '│' + days.map(d =>
    padCenter(chalk.white(`💨 ${d.wind}km/h`), COL_WIDTH)
  ).join('│') + '│'
  console.log(windRow)

  console.log(chalk.gray(bottomBorder))
  console.log()
}
