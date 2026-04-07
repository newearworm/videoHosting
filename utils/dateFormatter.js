export const formatDate = (dateString, options) => {
  const date = new Date(dateString)

  const settings = options || {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }

  return date.toLocaleString('ru-Ru', settings)
}

export const formatToKebabCaseDate = (dateString) => {
  const date = new Date(dateString)

  const yyyy = date.getFullYear() //Получить год (из 4 цифр)
  let mm = date.getMonth() + 1 //Получить месяц, от 0 до 11
  if (mm < 10) mm = '0' + mm
  let dd = date.getDate() //Получить число месяца, от 1 до 31
  if (dd < 10) dd = '0' + dd

  return `${yyyy}-${mm}-${dd}`
}

export const formatToNetCoreUTCDate = (dateString) => {
  const date = new Date(dateString)
  const yyyy = date.getFullYear() //Получить год (из 4 цифр)
  const m = date.getMonth() //Получить месяц, от 0 до 11
  const d = date.getDate() //Получить число месяца, от 1 до 31

  const utcDate = new Date(Date.UTC(yyyy, m, d, 0, 0, 0))

  //Output: "2025-03-11T12:36:00.000Z" (Month is 0-indexed in Date.UTC, so March is 2)
  return utcDate.toISOString()
}
