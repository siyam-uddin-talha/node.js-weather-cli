import axios from 'axios'

export async function getWeeklyForecast(latitude, longitude) {
  const url = 'https://api.open-meteo.com/v1/forecast'

  const { data } = await axios.get(url, {
    params: {
      latitude,
      longitude,
      daily: [
        'weathercode',
        'temperature_2m_max',
        'temperature_2m_min',
        'precipitation_sum',
        'windspeed_10m_max'
      ].join(','),
      timezone: 'auto',
      forecast_days: 7
    }
  })

  const { daily } = data

  return daily.time.map((date, i) => ({
    date,
    code:      daily.weathercode[i],
    tempMax:   Math.round(daily.temperature_2m_max[i]),
    tempMin:   Math.round(daily.temperature_2m_min[i]),
    rain:      daily.precipitation_sum[i],
    wind:      Math.round(daily.windspeed_10m_max[i])
  }))
}
