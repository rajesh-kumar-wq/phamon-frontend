export const asList = (data) => {
  if (Array.isArray(data)) return data
  if (Array.isArray(data?.results)) return data.results
  return []
}

export const money = (value) => {
  const amount = Number(value || 0)
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'UGX',
    maximumFractionDigits: 0,
  }).format(amount)
}

export const niceDate = (value) => {
  if (!value) return '-'
  return new Date(value).toLocaleDateString()
}

export const shortText = (value, fallback = '-') => value || fallback
