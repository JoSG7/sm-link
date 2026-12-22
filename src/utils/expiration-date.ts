function toDateInputValue(date: Date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")

  return `${year}-${month}-${day}`
}

export function getExpirationDateRange(referenceDate = new Date()) {
  const maximumDate = new Date(referenceDate)
  maximumDate.setFullYear(maximumDate.getFullYear() + 1)

  return {
    min: toDateInputValue(referenceDate),
    max: toDateInputValue(maximumDate),
  }
}
