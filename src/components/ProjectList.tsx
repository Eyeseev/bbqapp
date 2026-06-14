import { SectionView, Task, taskPriorityLabels, taskSectionLabels, taskStatusLabels } from '../types';
import { useState } from 'react';

type TaskListProps = {
  tasks: Task[];
  activeSection: SectionView;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onUpdate: (taskId: string, updates: Partial<Omit<Task, 'id'>>) => void;
  onComplete: (taskId: string) => void;
  onRestore: (taskId: string) => void;
};

const statusColorMap: Record<Task['status'], string> = {
  'not-started': 'var(--color-slate)',
  'in-progress': 'var(--color-orange)',
  blocked: 'var(--color-red)',
  done: 'var(--color-green)'
};

const priorityColorMap: Record<Task['priority'], string> = {
  high: 'var(--color-red)',
  medium: 'var(--color-gold)',
  low: 'var(--color-blue)'
};

export function TaskList({
  tasks,
  activeSection,
  onEdit,
  onDelete,
  onUpdate,
  onComplete,
  onRestore
}: TaskListProps) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) => {
    setExpanded((cur: Record<string, boolean>) => ({ ...cur, [id]: !cur[id] }));
  };
  if (!tasks.length) {
    return <p className="empty-state">No tasks are assigned to this section yet.</p>;
  }

  return (
    <div className="project-list">
      {tasks.map((task) => (
        <article
          key={task.id}
          className={`project-card ${
            task.id === 'dj-measure-platform'
              ? 'featured-task'
              : task.id === 'back-railing'
              ? 'milestone-task'
              : ''
          } ${expanded[task.id] ? 'expanded' : ''}`}
        >
          {task.id === 'dj-measure-platform' ? (
            <span className="featured-ribbon">BIG WIN</span>
          ) : null}
          <div className="project-card-heading">
            <div>
              <h3>{task.name}</h3>
              <div className="task-meta">
                <span className="task-pill" style={{ borderColor: priorityColorMap[task.priority] }}>
                  {task.priority.toUpperCase()}
                </span>
                <span className="task-pill light-pill">{task.category}</span>
              </div>
            </div>
            <span className="status-pill" style={{ backgroundColor: statusColorMap[task.status] }}>
              {taskStatusLabels.find((item) => item.value === task.status)?.label}
            </span>
          </div>

          <div className="project-card-details">
            <div className="card-row">
              <label>
                Status
                <select
                  value={task.status}
                  onChange={(event) =>
                    onUpdate(task.id, { status: event.target.value as Task['status'] })
                  }
                >
                  {taskStatusLabels.map((status) => (
                    <option key={status.value} value={status.value}>
                      {status.label}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Priority
                <select
                  value={task.priority}
                  onChange={(event) =>
                    onUpdate(task.id, { priority: event.target.value as Task['priority'] })
                  }
                >
                  {taskPriorityLabels.map((priority) => (
                    <option key={priority.value} value={priority.value}>
                      {priority.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {task.notes ? <p className="project-notes">{task.notes}</p> : null}

            {task.id === 'dj-measure-platform' ? (
              <span className="badge gold-badge">Big Win for Sharice</span>
            ) : null}
            {task.id === 'back-railing' ? (
              <span className="badge gold-badge">Big Win for Vic</span>
            ) : null}
          </div>

          <div className="project-card-actions">
            <button type="button" className="secondary-button" onClick={() => toggleExpand(task.id)} aria-expanded={!!expanded[task.id]}>
              Details
            </button>
            <button type="button" className="secondary-button" onClick={() => onEdit(task)}>
              Edit
            </button>
            <button type="button" className="secondary-button" onClick={() => onDelete(task.id)}>
              Delete
            </button>
            {task.status !== 'done' ? (
              <button type="button" className="primary-button" onClick={() => onComplete(task.id)}>
                Mark complete
              </button>
            ) : (
              <button type="button" className="primary-button" onClick={() => onRestore(task.id)}>
                Restore
              </button>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
