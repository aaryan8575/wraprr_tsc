export const formatDateTime = (dateString: string | Date) => {
  const date =
    typeof dateString === "string" ? new Date(dateString) : dateString

  if (isNaN(date.getTime())) {
    return "Invalid Date"
  }

  const timeFormatter = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  })

  const dateFormatter = new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "2-digit",
    year: "numeric",
  })

  const formattedTime = timeFormatter.format(date)
  const formattedDate = dateFormatter.format(date)

  return `${formattedTime}, ${formattedDate}`
}
