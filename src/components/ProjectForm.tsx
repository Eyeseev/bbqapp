import { useEffect, useState } from 'react';
import {
  Task,
  TaskCategory,
  TaskSection,
  taskCategoryLabels,
  taskPriorityLabels,
  taskSectionLabels,
  taskStatusLabels
} from '../types';

type TaskFormProps = {
  initialTask?: Omit<Task, 'id'>;
  defaultSection: TaskSection;
  submitLabel: string;
  onSave: (task: Omit<Task, 'id'>) => void;
  onCancel?: () => void;
};

const createEmptyTask = (defaultSection: TaskSection): Omit<Task, 'id'> => ({
  name: '',
  category: taskCategoryLabels[0].value,
  priority: 'medium',
  status: 'not-started',
  notes: '',
  section: defaultSection
});

export function TaskForm({ initialTask, defaultSection, submitLabel, onSave, onCancel }: TaskFormProps) {
  const [task, setTask] = useState<Omit<Task, 'id'>>(initialTask ?? createEmptyTask(defaultSection));
  const [error, setError] = useState('');

  useEffect(() => {
    setTask(initialTask ?? createEmptyTask(defaultSection));
  }, [initialTask, defaultSection]);

  const handleChange = <K extends keyof Omit<Task, 'id'>>(field: K, value: Omit<Task, 'id'>[K]) => {
    setTask((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!task.name.trim() || !task.category.trim()) {
      setError('Task name and category are required.');
      return;
    }

    onSave(task);
    if (!initialTask) {
      setTask(createEmptyTask(defaultSection));
    }
    setError('');
  };

  return (
    <form className="project-form" onSubmit={handleSubmit}>
      <label>
        Task name
        <input
          type="text"
          value={task.name}
          onChange={(event) => handleChange('name', event.target.value)}
          placeholder="Enter task name"
        />
      </label>

      <label>
        Category
        <select
          value={task.category}
          onChange={(event) => handleChange('category', event.target.value as TaskCategory)}
        >
          {taskCategoryLabels.map((category) => (
            <option key={category.value} value={category.value}>
              {category.label}
            </option>
          ))}
        </select>
      </label>

      <div className="form-row">
        <label>
          Priority
          <select
            value={task.priority}
            onChange={(event) => handleChange('priority', event.target.value as Task['priority'])}
          >
            {taskPriorityLabels.map((priority) => (
              <option key={priority.value} value={priority.value}>
                {priority.label}
              </option>
            ))}
          </select>
        </label>

        <label>
          Status
          <select
            value={task.status}
            onChange={(event) => handleChange('status', event.target.value as Task['status'])}
          >
            {taskStatusLabels.map((status) => (
              <option key={status.value} value={status.value}>
                {status.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label>
        Working section
        <select
          value={task.section}
          onChange={(event) => handleChange('section', event.target.value as TaskSection)}
        >
          {taskSectionLabels.map((section) => (
            <option key={section.value} value={section.value}>
              {section.label}
            </option>
          ))}
        </select>
      </label>

      <label>
        Notes
        <textarea
          value={task.notes}
          onChange={(event) => handleChange('notes', event.target.value)}
          placeholder="Optional notes or context"
          rows={4}
        />
      </label>

      {error ? <p className="form-error">{error}</p> : null}
      <div className="form-actions">
        <button type="submit" className="primary-button">
          {submitLabel}
        </button>
        {initialTask ? (
          <button type="button" className="secondary-button" onClick={onCancel}>
            Cancel
          </button>
        ) : null}
      </div>
    </form>
  );
}
