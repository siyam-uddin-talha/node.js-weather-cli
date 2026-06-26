import axios from 'axios'

export async function getCoordinates(city) {
  const url = 'https://geocoding-api.open-meteo.com/v1/search'
  const { data } = await axios.get(url, {
    params: { name: city, count: 1, language: 'en', format: 'json' }
  })

  if (!data.results?.length) {
    throw new Error(`City "${city}" not found.`)
  }

  const { latitude, longitude, name, country } = data.results[0]
  return { latitude, longitude, label: `${name}, ${country}` }
}
