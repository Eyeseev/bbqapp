export type TaskStatus = 'not-started' | 'in-progress' | 'blocked' | 'done';
export type TaskPriority = 'high' | 'medium' | 'low';
export type TaskCategory =
  | 'Yard and Exterior'
  | 'Shed'
  | 'DJ Area'
  | 'Seating and Shade'
  | 'Waste and Recycling'
  | 'Bathroom'
  | "Laila’s Room"
  | "Sharice’s Bedroom"
  | 'Living Room'
  | 'Back Room'
  | "Vic’s Apartment";
export type TaskSection = 'this-weekend' | 'before-bbq' | 'shopping' | 'decisions' | 'completed';
export type SectionView = 'home' | TaskSection;

export interface Task {
  id: string;
  name: string;
  category: TaskCategory;
  priority: TaskPriority;
  status: TaskStatus;
  notes: string;
  section: TaskSection;
}

export const taskStatusLabels: { value: TaskStatus; label: string }[] = [
  { value: 'not-started', label: 'Not Started' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'blocked', label: 'Blocked' },
  { value: 'done', label: 'Done' }
];

export const taskPriorityLabels: { value: TaskPriority; label: string }[] = [
  { value: 'high', label: 'High' },
  { value: 'medium', label: 'Medium' },
  { value: 'low', label: 'Low' }
];

export const taskCategoryLabels: { value: TaskCategory; label: string }[] = [
  { value: 'Yard and Exterior', label: 'Yard and Exterior' },
  { value: 'Shed', label: 'Shed' },
  { value: 'DJ Area', label: 'DJ Area' },
  { value: 'Seating and Shade', label: 'Seating and Shade' },
  { value: 'Waste and Recycling', label: 'Waste and Recycling' },
  { value: 'Bathroom', label: 'Bathroom' },
  { value: "Laila’s Room", label: "Laila’s Room" },
  { value: "Sharice’s Bedroom", label: "Sharice’s Bedroom" },
  { value: 'Living Room', label: 'Living Room' },
  { value: 'Back Room', label: 'Back Room' },
  { value: "Vic’s Apartment", label: "Vic’s Apartment" }
];

export const taskSectionLabels: { value: TaskSection; label: string }[] = [
  { value: 'this-weekend', label: 'This Weekend' },
  { value: 'before-bbq', label: 'Before the BBQ' },
  { value: 'shopping', label: 'Shopping' },
  { value: 'decisions', label: 'Decisions' },
  { value: 'completed', label: 'Completed' }
];
