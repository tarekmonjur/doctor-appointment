export type IDay =
  | 'sunday'
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday';

export interface IAvailabilitySlot {
  slot_id: string;
  uid: string;
  day: IDay;
  start_time: string;
  end_time: string;
  duration: number;
  created_at?: string;
  updated_at?: string;
}
