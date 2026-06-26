#!/usr/bin/env node
import { program } from 'commander'
import ora from 'ora'
import { getCoordinates } from './geocode.js'
import { getWeeklyForecast } from './weather.js'
import { renderForecast } from './render.js'

program
  .name('weather')
  .description('Weekly weather forecast in your terminal')
  .version('1.0.0')
  .option('-c, --city <city>', 'City name', 'London')
  .option('--celsius', 'Show in Celsius (default)')
  .parse()

const { city } = program.opts()

const spinner = ora(`Fetching forecast for ${city}...`).start()

try {
  const { latitude, longitude, label } = await getCoordinates(city)
  const forecast = await getWeeklyForecast(latitude, longitude)
  spinner.stop()
  renderForecast(label, forecast)
} catch (err) {
  spinner.fail(err.message)
  process.exit(1)
}
