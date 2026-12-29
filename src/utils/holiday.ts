import type { AAMeeting } from "./meetings"

type Holiday = Pick<AAMeeting, "id" | "timeStart" | "timeEnd" | "typeNote"> & {
  date: string
}

const data =
  document.querySelector<HTMLElement>("[data-holiday]")?.dataset.holiday
const holiday: Holiday | undefined = data && JSON.parse(data)

export function activeHoliday(now: Date) {
  if (!holiday) return
  // От окончания предыдущего четверга до полуночи после праздника по Москве.
  const day = 24 * 60 * 60 * 1000
  const until = Date.parse(holiday.date + "T00:00:00+03:00") + day
  if (now.getTime() >= until - 7 * day && now.getTime() < until) return holiday
}
