import { getCollection, type CollectionEntry } from "astro:content"

export type AAMeetingEntry = CollectionEntry<"aa-meetings">
export type AAMeeting = AAMeetingEntry["data"]

export type AlanonMeetingEntry = CollectionEntry<"alanon-meetings">
export type AlanonMeeting = AlanonMeetingEntry["data"]

export async function getSortedAAMeetings(): Promise<AAMeetingEntry[]> {
  const all = await getCollection("aa-meetings")
  return all.sort((a, b) => {
    if (a.data.dayIndex !== b.data.dayIndex) {
      return a.data.dayIndex - b.data.dayIndex
    }
    return a.data.timeStart.localeCompare(b.data.timeStart)
  })
}

export async function getSortedAlanonMeetings(): Promise<AlanonMeetingEntry[]> {
  const all = await getCollection("alanon-meetings")
  return all.sort((a, b) => a.data.dayIndex - b.data.dayIndex)
}
