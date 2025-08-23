export interface Habit {
  id: number
  title: string
  description: string
  frequency: "daily" | "weekly" | "monthly" | string
  streak_count: number
  last_completed: string | null
  created_at: string
  user_id: string 
}

export interface HabitCompletion {
  id: number;
  habit_id: number;
  user_id: string;
  created_at: string;      
  last_completed: string;   
}
