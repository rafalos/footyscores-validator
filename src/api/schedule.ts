import { type Schedule, type ScheduleApiResponse } from '../types/schedule';

const BASE_URL =
  'https://stacy.olympics.com/OG2024/data/SCH_StartList~comp=OG2024~disc=FBL~lang=ENG.json';

export const fetchSchedule = async (): Promise<Schedule[]> => {
  const response = await fetch(BASE_URL);
  const data: ScheduleApiResponse = await response.json();

  return data.schedules;
};
