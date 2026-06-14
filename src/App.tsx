import { useEffect, useMemo, useState } from 'react';
import {
  SectionView,
  Task,
  TaskCategory,
  TaskSection,
  taskCategoryLabels,
  taskPriorityLabels,
  taskSectionLabels
} from './types';
import { TaskForm } from './components/ProjectForm';
import { TaskList } from './components/ProjectList';
import './App.css';

const EVENT_DATE = new Date('2026-07-11T00:00:00');
const STORAGE_KEY = 'bbq-task-tracker-v1';
const DATA_VERSION = 2;

interface StoredTaskData {
  version: number;
  tasks: Task[];
}

const defaultTasks: Task[] = [
  {
    id: 'yard-weeds',
    name: 'Pull weeds from the lawn',
    category: 'Yard and Exterior',
    priority: 'high',
    status: 'not-started',
    notes: '',
    section: 'before-bbq'
  },
  {
    id: 'yard-weed-killer',
    name: 'Apply weed killer or weed-and-feed',
    category: 'Yard and Exterior',
    priority: 'high',
    status: 'not-started',
    notes: '',
    section: 'before-bbq'
  },
  {
    id: 'yard-rose-garden',
    name: 'Prune and clean up the rose garden',
    category: 'Yard and Exterior',
    priority: 'high',
    status: 'not-started',
    notes: '',
    section: 'before-bbq'
  },
  {
    id: 'yard-insect-treatment',
    name: 'Spray the yard with Cutter insect treatment',
    category: 'Yard and Exterior',
    priority: 'high',
    status: 'not-started',
    notes: '',
    section: 'before-bbq'
  },
  {
    id: 'yard-wash-furniture',
    name: 'Wash the outdoor furniture',
    category: 'Yard and Exterior',
    priority: 'high',
    status: 'not-started',
    notes: '',
    section: 'this-weekend'
  },
  {
    id: 'yard-clean-concrete',
    name: 'Deep-clean the concrete',
    category: 'Yard and Exterior',
    priority: 'high',
    status: 'not-started',
    notes: '',
    section: 'this-weekend'
  },
  {
    id: 'yard-layout',
    name: 'Plan the final yard and seating layout',
    category: 'Yard and Exterior',
    priority: 'high',
    status: 'not-started',
    notes: '',
    section: 'before-bbq'
  },
  {
    id: 'back-railing',
    name: 'Paint the damaged back railing black',
    category: 'Yard and Exterior',
    priority: 'medium',
    status: 'not-started',
    notes: 'Big Win for Vic',
    section: 'this-weekend'
  },
  {
    id: 'outdoor-lighting',
    name: 'Add outdoor lighting',
    category: 'Yard and Exterior',
    priority: 'medium',
    status: 'not-started',
    notes: '',
    section: 'before-bbq'
  },
  {
    id: 'pressure-washer',
    name: 'Research a cheap light-duty pressure washer',
    category: 'Yard and Exterior',
    priority: 'medium',
    status: 'not-started',
    notes: '',
    section: 'shopping'
  },
  {
    id: 'shed-clean',
    name: 'Clean and organize the shed',
    category: 'Shed',
    priority: 'high',
    status: 'not-started',
    notes: '',
    section: 'before-bbq'
  },
  {
    id: 'shed-stucco',
    name: 'Stucco the exposed brick areas and outside walls',
    category: 'Shed',
    priority: 'high',
    status: 'not-started',
    notes: '',
    section: 'before-bbq'
  },
  {
    id: 'shed-cure',
    name: 'Allow the stucco to cure',
    category: 'Shed',
    priority: 'high',
    status: 'not-started',
    notes: '',
    section: 'before-bbq'
  },
  {
    id: 'shed-paint-bricks',
    name: 'Paint the shed bricks and walls',
    category: 'Shed',
    priority: 'high',
    status: 'not-started',
    notes: '',
    section: 'before-bbq'
  },
  {
    id: 'shed-storage-bins',
    name: 'Buy additional BJ’s storage bins',
    category: 'Shed',
    priority: 'medium',
    status: 'not-started',
    notes: '',
    section: 'shopping'
  },
  {
    id: 'shed-organize-supplies',
    name: 'Organize stored supplies',
    category: 'Shed',
    priority: 'medium',
    status: 'not-started',
    notes: '',
    section: 'before-bbq'
  },
  {
    id: 'shed-touchup-shelf',
    name: 'Touch up the small painted shelf',
    category: 'Shed',
    priority: 'medium',
    status: 'not-started',
    notes: '',
    section: 'before-bbq'
  },
  {
    id: 'dj-measure-table',
    name: 'Measure the DJ table and equipment footprint',
    category: 'DJ Area',
    priority: 'high',
    status: 'not-started',
    notes: '',
    section: 'this-weekend'
  },
  {
    id: 'dj-measure-platform',
    name: 'Measure the DJ platform area',
    category: 'DJ Area',
    priority: 'high',
    status: 'not-started',
    notes: 'Big Win for Sharice',
    section: 'this-weekend'
  },
  {
    id: 'dj-decide-size',
    name: 'Decide the platform size',
    category: 'DJ Area',
    priority: 'high',
    status: 'not-started',
    notes: '',
    section: 'decisions'
  },
  {
    id: 'dj-buy-materials',
    name: 'Buy exterior plywood and support materials',
    category: 'DJ Area',
    priority: 'high',
    status: 'not-started',
    notes: '',
    section: 'shopping'
  },
  {
    id: 'dj-build-platform',
    name: 'Build and level the DJ platform',
    category: 'DJ Area',
    priority: 'high',
    status: 'not-started',
    notes: '',
    section: 'before-bbq'
  },
  {
    id: 'dj-power-access',
    name: 'Confirm access to power and extension cords',
    category: 'DJ Area',
    priority: 'high',
    status: 'not-started',
    notes: '',
    section: 'decisions'
  },
  {
    id: 'dj-weather-protection',
    name: 'Plan protection from rain or strong sun',
    category: 'DJ Area',
    priority: 'high',
    status: 'not-started',
    notes: '',
    section: 'decisions'
  },
  {
    id: 'seating-count-chairs',
    name: 'Count all usable chairs',
    category: 'Seating and Shade',
    priority: 'high',
    status: 'not-started',
    notes: '',
    section: 'this-weekend'
  },
  {
    id: 'seating-determine-more-chairs',
    name: 'Determine how many additional chairs are needed',
    category: 'Seating and Shade',
    priority: 'high',
    status: 'not-started',
    notes: '',
    section: 'decisions'
  },
  {
    id: 'seating-clean-chairs',
    name: 'Clean the existing chairs',
    category: 'Seating and Shade',
    priority: 'high',
    status: 'not-started',
    notes: '',
    section: 'this-weekend'
  },
  {
    id: 'seating-test-tent',
    name: 'Test the existing tent',
    category: 'Seating and Shade',
    priority: 'high',
    status: 'not-started',
    notes: '',
    section: 'this-weekend'
  },
  {
    id: 'seating-plan-placement',
    name: 'Plan table, bar, DJ, cooler, and chair placement',
    category: 'Seating and Shade',
    priority: 'high',
    status: 'not-started',
    notes: '',
    section: 'before-bbq'
  },
  {
    id: 'seating-shade-tent',
    name: 'Decide whether another shade tent is necessary',
    category: 'Seating and Shade',
    priority: 'medium',
    status: 'not-started',
    notes: '',
    section: 'decisions'
  },
  {
    id: 'seating-buy-bar',
    name: 'Research or purchase a small outdoor bar',
    category: 'Seating and Shade',
    priority: 'medium',
    status: 'not-started',
    notes: '',
    section: 'shopping'
  },
  {
    id: 'seating-bench-seating',
    name: 'Decide whether additional outdoor bench seating is needed',
    category: 'Seating and Shade',
    priority: 'medium',
    status: 'not-started',
    notes: '',
    section: 'decisions'
  },
  {
    id: 'waste-bin',
    name: 'Buy a large recycling bin',
    category: 'Waste and Recycling',
    priority: 'high',
    status: 'not-started',
    notes: '',
    section: 'shopping'
  },
  {
    id: 'waste-bags',
    name: 'Buy correctly sized recycling bags',
    category: 'Waste and Recycling',
    priority: 'high',
    status: 'not-started',
    notes: '',
    section: 'shopping'
  },
  {
    id: 'waste-trash-capacity',
    name: 'Confirm regular trash-bin capacity',
    category: 'Waste and Recycling',
    priority: 'high',
    status: 'not-started',
    notes: '',
    section: 'before-bbq'
  },
  {
    id: 'waste-plan-stations',
    name: 'Plan trash and recycling station locations',
    category: 'Waste and Recycling',
    priority: 'high',
    status: 'not-started',
    notes: '',
    section: 'before-bbq'
  },
  {
    id: 'bathroom-clean',
    name: 'Deep-clean the bathroom and grout',
    category: 'Bathroom',
    priority: 'medium',
    status: 'not-started',
    notes: '',
    section: 'before-bbq'
  },
  {
    id: 'bathroom-paint-estimate',
    name: 'Estimate paint and supply requirements',
    category: 'Bathroom',
    priority: 'medium',
    status: 'not-started',
    notes: '',
    section: 'decisions'
  },
  {
    id: 'bathroom-paint-decision',
    name: 'Decide whether painting is worth doing before the BBQ',
    category: 'Bathroom',
    priority: 'medium',
    status: 'not-started',
    notes: '',
    section: 'decisions'
  },
  {
    id: 'bathroom-shelves',
    name: 'Finish any optional bathroom shelves',
    category: 'Bathroom',
    priority: 'low',
    status: 'not-started',
    notes: '',
    section: 'before-bbq'
  },
  {
    id: 'laila-review',
    name: 'Review what remains unfinished',
    category: "Laila’s Room",
    priority: 'medium',
    status: 'not-started',
    notes: '',
    section: 'before-bbq'
  },
  {
    id: 'laila-immediate',
    name: 'Identify anything that must be completed immediately',
    category: "Laila’s Room",
    priority: 'medium',
    status: 'not-started',
    notes: '',
    section: 'decisions'
  },
  {
    id: 'laila-storage-bins',
    name: 'Buy storage bins if needed',
    category: "Laila’s Room",
    priority: 'medium',
    status: 'not-started',
    notes: '',
    section: 'shopping'
  },
  {
    id: 'laila-organize',
    name: 'Finish basic organizing and decluttering',
    category: "Laila’s Room",
    priority: 'medium',
    status: 'not-started',
    notes: '',
    section: 'before-bbq'
  },
  {
    id: 'sharice-declutter',
    name: 'Declutter the room',
    category: "Sharice’s Bedroom",
    priority: 'medium',
    status: 'not-started',
    notes: '',
    section: 'before-bbq'
  },
  {
    id: 'sharice-storage-bins',
    name: 'Buy appropriate storage bins',
    category: "Sharice’s Bedroom",
    priority: 'medium',
    status: 'not-started',
    notes: '',
    section: 'shopping'
  },
  {
    id: 'sharice-remove-misplaced',
    name: 'Remove anything that does not belong in the room',
    category: "Sharice’s Bedroom",
    priority: 'medium',
    status: 'not-started',
    notes: '',
    section: 'before-bbq'
  },
  {
    id: 'living-curtains-identify',
    name: 'Identify the one or two curtains that are too long',
    category: 'Living Room',
    priority: 'medium',
    status: 'not-started',
    notes: '',
    section: 'before-bbq'
  },
  {
    id: 'living-curtains-measure',
    name: 'Measure the correct curtain length',
    category: 'Living Room',
    priority: 'medium',
    status: 'not-started',
    notes: '',
    section: 'before-bbq'
  },
  {
    id: 'living-curtains-replace',
    name: 'Replace them with shorter curtains',
    category: 'Living Room',
    priority: 'medium',
    status: 'not-started',
    notes: '',
    section: 'before-bbq'
  },
  {
    id: 'backroom-clean',
    name: 'Clean and reset the room',
    category: 'Back Room',
    priority: 'medium',
    status: 'not-started',
    notes: '',
    section: 'before-bbq'
  },
  {
    id: 'backroom-sort-supplies',
    name: 'Sort loose supplies',
    category: 'Back Room',
    priority: 'medium',
    status: 'not-started',
    notes: '',
    section: 'before-bbq'
  },
  {
    id: 'backroom-buy-bins',
    name: 'Buy storage bins',
    category: 'Back Room',
    priority: 'medium',
    status: 'not-started',
    notes: '',
    section: 'shopping'
  },
  {
    id: 'backroom-storage-zones',
    name: 'Create clear storage zones',
    category: 'Back Room',
    priority: 'medium',
    status: 'not-started',
    notes: '',
    section: 'before-bbq'
  },
  {
    id: 'backroom-presentable',
    name: 'Make the room presentable and usable',
    category: 'Back Room',
    priority: 'medium',
    status: 'not-started',
    notes: '',
    section: 'before-bbq'
  },
  {
    id: 'vic-clean-apartment',
    name: 'Clean the apartment in case guests visit',
    category: "Vic’s Apartment",
    priority: 'low',
    status: 'not-started',
    notes: '',
    section: 'before-bbq'
  },
  {
    id: 'vic-organize-fridge',
    name: 'Clear and organize the refrigerator',
    category: "Vic’s Apartment",
    priority: 'low',
    status: 'not-started',
    notes: '',
    section: 'before-bbq'
  },
  {
    id: 'completed-patches',
    name: 'Filled front-yard bare patches with soil and seed',
    category: 'Yard and Exterior',
    priority: 'low',
    status: 'done',
    notes: '',
    section: 'completed'
  },
  {
    id: 'completed-curtain-rod',
    name: 'Replaced Sharice’s bedroom curtain rod',
    category: "Sharice’s Bedroom",
    priority: 'low',
    status: 'done',
    notes: '',
    section: 'completed'
  },
  {
    id: 'completed-charcoal',
    name: 'Bought charcoal',
    category: 'Yard and Exterior',
    priority: 'low',
    status: 'done',
    notes: '',
    section: 'completed'
  },
  {
    id: 'completed-grill-supplies',
    name: 'Confirmed grill and grilling supplies',
    category: 'Yard and Exterior',
    priority: 'low',
    status: 'done',
    notes: '',
    section: 'completed'
  },
  {
    id: 'completed-cleaned-grill',
    name: 'Cleaned the grill',
    category: 'Yard and Exterior',
    priority: 'low',
    status: 'done',
    notes: '',
    section: 'completed'
  }
];

function isStoredTaskData(value: unknown): value is StoredTaskData {
  return (
    typeof value === 'object' &&
    value !== null &&
    'version' in value &&
    'tasks' in value &&
    Array.isArray((value as any).tasks)
  );
}

function getStoredTasks(): Task[] {
  if (typeof window === 'undefined') {
    return defaultTasks;
  }

  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return defaultTasks;
  }

  try {
    const parsed = JSON.parse(raw) as unknown;
    if (isStoredTaskData(parsed) && parsed.version === DATA_VERSION) {
      return parsed.tasks;
    }
  } catch {
    // Ignore parse errors and fall back to default seed data.
  }

  return defaultTasks;
}

function saveTasksToStorage(tasks: Task[]) {
  window.localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({ version: DATA_VERSION, tasks })
  );
}

function formatCountdown(date: Date) {
  const now = new Date();
  const diff = Math.max(0, date.getTime() - now.getTime());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  return { days, hours, minutes };
}

function App() {
  const [tasks, setTasks] = useState<Task[]>(getStoredTasks);
  const [activeSection, setActiveSection] = useState<SectionView>('home');
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [collapsedGroups, setCollapsedGroups] = useState<Record<TaskCategory, boolean>>(
    () =>
      taskCategoryLabels.reduce((acc, category) => {
        acc[category.value] = false;
        return acc;
      }, {} as Record<TaskCategory, boolean>)
  );

  useEffect(() => {
    saveTasksToStorage(tasks);
  }, [tasks]);

  const countdown = useMemo(() => formatCountdown(EVENT_DATE), []);

  const thisWeekendTasks = useMemo(
    () => tasks.filter((task) => task.section === 'this-weekend' && task.status !== 'done'),
    [tasks]
  );

  const highPriorityTasks = useMemo(
    () => tasks.filter((task) => task.priority === 'high' && task.status !== 'done' && task.section !== 'completed'),
    [tasks]
  );

  const shoppingTasks = useMemo(
    () => tasks.filter((task) => task.section === 'shopping' && task.status !== 'done'),
    [tasks]
  );

  const decisionTasks = useMemo(
    () => tasks.filter((task) => task.section === 'decisions' && task.status !== 'done'),
    [tasks]
  );

  const completedTasks = useMemo(() => tasks.filter((task) => task.status === 'done'), [tasks]);

  const visibleTasks = useMemo(() => {
    if (activeSection === 'home') {
      return [];
    }

    if (activeSection === 'completed') {
      return completedTasks;
    }

    return tasks.filter((task) => task.section === activeSection);
  }, [activeSection, tasks, completedTasks]);

  const stats = useMemo(
    () => ({
      total: tasks.length,
      open: tasks.filter((task) => task.status !== 'done').length,
      thisWeekend: thisWeekendTasks.length,
      completed: completedTasks.length,
      notStarted: tasks.filter((task) => task.status === 'not-started').length,
      inProgress: tasks.filter((task) => task.status === 'in-progress').length,
      blocked: tasks.filter((task) => task.status === 'blocked').length
    }),
    [tasks, thisWeekendTasks.length, completedTasks.length]
  );

  const previewResults = useMemo(
    () => ({
      thisWeekend: thisWeekendTasks.slice(0, 4),
      highPriority: highPriorityTasks.slice(0, 4),
      shopping: shoppingTasks.slice(0, 4),
      decisions: decisionTasks.slice(0, 4),
      recentCompleted: completedTasks.slice(-3).reverse()
    }),
    [thisWeekendTasks, highPriorityTasks, shoppingTasks, decisionTasks, completedTasks]
  );

  const beforeBBQGroups = useMemo(
    () =>
      taskCategoryLabels
        .map((category) => ({
          category: category.value,
          tasks: tasks.filter(
            (task) => task.section === 'before-bbq' && task.category === category.value && task.status !== 'done'
          )
        }))
        .filter((group) => group.tasks.length > 0),
    [tasks]
  );

  const openAddModal = () => {
    setEditingTask(null);
    setShowTaskModal(true);
  };

  const closeModal = () => {
    setShowTaskModal(false);
    setEditingTask(null);
  };

  const handleAddTask = (task: Omit<Task, 'id'>) => {
    setTasks((current) => [{ ...task, id: `task-${Date.now()}` }, ...current]);
    closeModal();
  };

  const handleStartEdit = (task: Task) => {
    setEditingTask(task);
    setShowTaskModal(true);
  };

  const handleSaveTask = (task: Task) => {
    setTasks((current) => current.map((item) => (item.id === task.id ? task : item)));
    closeModal();
  };

  const handleDeleteTask = (taskId: string) => {
    const task = tasks.find((item) => item.id === taskId);
    if (!task) return;
    if (window.confirm(`Delete task “${task.name}”? This cannot be undone.`)) {
      setTasks((current) => current.filter((item) => item.id !== taskId));
    }
  };

  const handleUpdateTask = (taskId: string, updates: Partial<Omit<Task, 'id'>>) => {
    setTasks((current) =>
      current.map((item) => {
        if (item.id !== taskId) {
          return item;
        }

        const next = { ...item, ...updates };
        if (updates.status === 'done') {
          return { ...next, section: 'completed' };
        }

        if (item.section === 'completed' && updates.status) {
          return { ...next, section: 'before-bbq' };
        }

        return next;
      })
    );
  };

  const handleCompleteTask = (taskId: string) => {
    setTasks((current) =>
      current.map((item) =>
        item.id === taskId
          ? { ...item, status: 'done', section: 'completed' }
          : item
      )
    );
  };

  const handleRestoreTask = (taskId: string) => {
    setTasks((current) =>
      current.map((item) =>
        item.id === taskId
          ? { ...item, status: 'not-started', section: 'before-bbq' }
          : item
      )
    );
  };

  const sectionButtons = [
    { value: 'home' as SectionView, label: 'Home' },
    ...taskSectionLabels.map((section) => ({ value: section.value as SectionView, label: section.label }))
  ];

  // compute Next Actions (max 3) using prioritized buckets without duplicates
  const nextActions = useMemo(() => {
    const active = tasks.filter((t) => t.status !== 'done');

    const inThisWeekend = active.filter((t) => t.section === 'this-weekend');
    const highPriority = active.filter((t) => t.priority === 'high');
    const inProgress = active.filter((t) => t.status === 'in-progress');
    const remaining = active.filter(
      (t) => t.section !== 'this-weekend' && t.priority !== 'high' && t.status !== 'in-progress'
    );

    const ordered: Task[] = [];
    const pushUnique = (list: Task[]) => {
      list.forEach((t) => {
        if (!ordered.find((o) => o.id === t.id)) ordered.push(t);
      });
    };

    // ensure DJ platform is first if active and in this-weekend
    const dj = inThisWeekend.find((t) => t.id === 'dj-measure-platform');
    if (dj) ordered.push(dj);

    pushUnique(inProgress);
    pushUnique(inThisWeekend.filter((t) => t.priority === 'high'));
    pushUnique(inThisWeekend);
    pushUnique(highPriority);
    pushUnique(remaining);

    return ordered.slice(0, 3);
  }, [tasks]);

  const thisWeekendActionTasks = useMemo(() => {
    const nextIds = nextActions.map((task) => task.id);
    return tasks.filter(
      (task) =>
        task.status !== 'done' &&
        task.section === 'this-weekend' &&
        !nextIds.includes(task.id)
    );
  }, [tasks, nextActions]);

  const waitingBlockedTasks = useMemo(() => {
    return tasks.filter((task) => {
      const notes = task.notes?.toLowerCase() ?? '';
      const waitingNote = /wait|waiting|pending|holding|stalled|blocked/.test(notes);
      return task.status !== 'done' && (task.status === 'blocked' || waitingNote);
    });
  }, [tasks]);

  const decisionTasksList = useMemo(
    () => tasks.filter((task) => task.status !== 'done' && task.section === 'decisions'),
    [tasks]
  );

  const nextDecision = decisionTasksList[0];
  const moreDecisions = Math.max(0, decisionTasksList.length - 1);

  const nextActionsRef = (el: HTMLDivElement | null) => {
    // keep ref for scrolling from sticky bar
    (window as any).__nextActionsEl = el;
  };

  const scrollToNextActions = () => {
    const el = (window as any).__nextActionsEl as HTMLDivElement | undefined;
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const [showSticky, setShowSticky] = useState(true);

  const defaultSection: TaskSection =
    activeSection === 'home' || activeSection === 'completed'
      ? 'before-bbq'
      : activeSection;

  const activeSectionLabel =
    activeSection === 'home'
      ? 'Action Center'
      : taskSectionLabels.find((section) => section.value === activeSection)?.label ?? 'Tasks';

  const toggleGroup = (category: TaskCategory) => {
    setCollapsedGroups((current) => ({
      ...current,
      [category]: !current[category]
    }));
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-graphics" aria-hidden="true">
          <svg className="firework firework-left" viewBox="0 0 64 64" width="96" height="96" focusable="false">
            <g fill="none" stroke="var(--gold)" strokeWidth="1.6" strokeLinecap="round">
              <path d="M32 8v10" />
              <path d="M32 46v10" />
              <path d="M8 32h10" />
              <path d="M46 32h10" />
              <path d="M16 16l7 7" />
              <path d="M41 41l7 7" />
              <circle cx="32" cy="32" r="3" fill="var(--primary)" stroke="none" />
            </g>
          </svg>
          <svg className="firework firework-right" viewBox="0 0 64 64" width="96" height="96" focusable="false">
            <g fill="none" stroke="var(--primary)" strokeWidth="1.6" strokeLinecap="round">
              <path d="M32 6v12" />
              <path d="M32 46v12" />
              <path d="M6 32h12" />
              <path d="M46 32h12" />
              <path d="M16 48l9-9" />
              <path d="M39 15l9-9" />
              <circle cx="32" cy="32" r="2.6" fill="var(--gold)" stroke="none" />
            </g>
          </svg>
          <div className="header-stripe header-stripe-left"></div>
          <div className="header-stripe header-stripe-right"></div>
          <span className="header-star top-left"></span>
          <span className="header-star top-right"></span>
          <span className="header-star bottom-left"></span>
        </div>
        <div className="title-block">
          <p className="eyebrow">Phase 1 • BBQ Task Tracker</p>
          <h1>
            <span className="headline-brush">Summer</span> BBQ Task Board
          </h1>
          <div className="headline-underline"></div>
          <div className="poster-spark-group">
            <span className="spark spark-small"></span>
            <span className="spark spark-medium"></span>
            <span className="spark spark-large"></span>
          </div>
        </div>

        <button type="button" className="add-task-cta" onClick={openAddModal}>
          <span className="add-task-icon">+</span>
          <span className="add-task-label">Add Task</span>
        </button>

        <div className="summary-column">
          <div className="event-card">
            <svg className="event-emblem" viewBox="0 0 64 64" width="36" height="36" aria-hidden="true">
              <defs>
                <linearGradient id="flameGrad" x1="0" x2="1">
                  <stop offset="0%" stopColor="var(--primary)" />
                  <stop offset="100%" stopColor="var(--gold)" />
                </linearGradient>
              </defs>
              <g fill="url(#flameGrad)">
                <path d="M32 10c-6 8-8 14-8 20 0 10 8 14 8 14s8-4 8-14c0-6-2-12-8-20z" />
                <path d="M32 18c-3 4-4 7-4 10 0 5 4 8 4 8s4-3 4-8c0-3-1-6-4-10z" fillOpacity="0.95" />
              </g>
              <rect x="8" y="50" width="48" height="6" rx="2" fill="var(--navy)" />
            </svg>
            <p className="event-label">Event date</p>
            <h2>Saturday, July 11, 2026</h2>
            <p className="event-countdown">
              <span>{countdown.days} days</span>
              <span>{countdown.hours} hrs</span>
              <span>{countdown.minutes} mins</span>
            </p>
          </div>

        </div>
      </header>

      <nav className="section-nav">
        {sectionButtons.map((section) => (
          <button
            key={section.value}
            type="button"
            className={section.value === activeSection ? 'nav-tab active' : 'nav-tab'}
            onClick={() => {
              setActiveSection(section.value);
              setShowTaskModal(false);
              setEditingTask(null);
            }}
          >
            {section.label}
          </button>
        ))}
      </nav>

      {/* Next Actions placement moved into Home block to allow summary strip first */}

      <main className="main-grid">
        {activeSection === 'home' ? (
          <>
            <div className="home-panel-header">
              <div>
                <h2>{activeSectionLabel}</h2>
                <p>Focused action panels for what to do next.</p>
              </div>
            </div>
            <div className="home-action-grid">
              <div className="home-left">
                <section className="panel action-panel do-next-panel" ref={nextActionsRef}>
                  <div className="panel-heading">
                    <div>
                      <h3>DO NEXT</h3>
                      <p className="panel-note">What should happen first</p>
                    </div>
                    {nextActions.length ? <span className="panel-badge">{nextActions.length} items</span> : null}
                  </div>
                  <div className="action-row-list">
                    {nextActions.length === 0 ? (
                      <div className="empty-state">No active actions right now.</div>
                    ) : (
                      nextActions.map((task, idx) => (
                        <div key={task.id} className={`action-row ${idx === 0 ? 'primary-action' : ''}`}>
                          <div>
                            {idx === 0 ? <span className="do-next-badge">DO THIS NEXT</span> : null}
                            <div className="action-name">{task.name}</div>
                            <div className="action-meta">
                              <span className="badge category">{task.category}</span>
                              <span className={`badge priority-${task.priority}`}>{task.priority.toUpperCase()}</span>
                              <span className="status-pill-small">{task.status}</span>
                            </div>
                          </div>
                          <div className="action-row-buttons">
                            <button className="primary-button" onClick={() => handleCompleteTask(task.id)}>Complete</button>
                            <button className="secondary-button" onClick={() => handleStartEdit(task)}>Open</button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </section>

                <section className="panel action-panel weekend-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>THIS WEEKEND</h3>
                      <p className="panel-note">{thisWeekendActionTasks.length} tasks</p>
                    </div>
                    <button className="secondary-button small" onClick={() => setActiveSection('this-weekend')}>View This Weekend</button>
                  </div>
                  {thisWeekendActionTasks.length ? (
                    <div className="action-row-list">
                      {thisWeekendActionTasks.slice(0, 4).map((task) => (
                        <div key={task.id} className="action-row">
                          <div>
                            <div className="action-name">{task.name}</div>
                            <div className="action-meta">
                              <span className="badge category">{task.category}</span>
                              <span className={`badge priority-${task.priority}`}>{task.priority.toUpperCase()}</span>
                              <span className="status-pill-small">{task.status}</span>
                            </div>
                          </div>
                          <div className="action-row-buttons">
                            <button className="secondary-button" onClick={() => handleStartEdit(task)}>Open</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : thisWeekendTasks.length ? (
                    <div className="empty-state" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.6rem' }}>
                      <span>This Weekend · {thisWeekendTasks.length} tasks · All currently shown in Do Next</span>
                      <button className="secondary-button" onClick={() => setActiveSection('this-weekend')}>View</button>
                    </div>
                  ) : (
                    <div className="empty-state">No weekend tasks are assigned yet.</div>
                  )}
                </section>
              </div>

              <div className="home-right">
                <section className="panel action-panel blocked-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>WAITING / BLOCKED</h3>
                      <p className="panel-note">What is stalled or waiting</p>
                    </div>
                  </div>
                  {waitingBlockedTasks.length ? (
                    <div className="action-row-list">
                      {waitingBlockedTasks.slice(0, 3).map((task) => (
                        <div key={task.id} className="action-row blocked-row">
                          <div>
                            <div className="action-name">{task.name}</div>
                            <div className="action-meta">
                              <span className="badge category">{task.category}</span>
                            </div>
                            {task.notes ? <p className="action-note">{task.notes}</p> : null}
                          </div>
                          <div className="action-row-buttons">
                            <button className="secondary-button" onClick={() => handleStartEdit(task)}>Open</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="empty-state">Nothing is currently blocked.</div>
                  )}
                </section>

                <section className="panel action-panel decision-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>NEXT DECISION</h3>
                      <p className="panel-note">What needs your choice next</p>
                    </div>
                  </div>
                  {nextDecision ? (
                    <div className="action-row decision-row">
                      <div>
                        <div className="action-name">{nextDecision.name}</div>
                        <div className="action-meta">
                          <span className="badge category">{nextDecision.category}</span>
                        </div>
                        {nextDecision.notes ? <p className="action-note">{nextDecision.notes}</p> : null}
                        {moreDecisions > 0 ? <p className="more-decisions">+ {moreDecisions} more decisions</p> : null}
                      </div>
                      <div className="action-row-buttons">
                        <button className="primary-button" onClick={() => handleStartEdit(nextDecision)}>Decide</button>
                      </div>
                    </div>
                  ) : (
                    <div className="empty-state">No decision needed right now.</div>
                  )}
                </section>
              </div>
            </div>
          </>) : (
            <section className="panel">
              <div className="panel-header">
                <div>
                  <h2>{activeSectionLabel}</h2>
                  <p>{`Tasks in the ${activeSectionLabel} section.`}</p>
                </div>
              </div>
              {activeSection === 'before-bbq' ? (
                <div className="grouped-section-list">
              {beforeBBQGroups.map((group) => (
                <div key={group.category} className="group-panel">
                  <button
                    type="button"
                    className="group-toggle"
                    onClick={() => toggleGroup(group.category)}
                  >
                    <span>{group.category}</span>
                    <span>{collapsedGroups[group.category] ? '+' : '-'}</span>
                  </button>
                  {!collapsedGroups[group.category] ? (
                    <TaskList
                      tasks={group.tasks}
                      activeSection={activeSection}
                      onEdit={handleStartEdit}
                      onDelete={handleDeleteTask}
                      onUpdate={handleUpdateTask}
                      onComplete={handleCompleteTask}
                      onRestore={handleRestoreTask}
                    />
                  ) : null}
                </div>
              ))}
              {beforeBBQGroups.length === 0 ? <p className="empty-state">No tasks are assigned to this section yet.</p> : null}
            </div>
          ) : activeSection === 'completed' ? (
            <div className="completed-compact">
              {visibleTasks.map((task) => (
                <div key={task.id} className="completed-row">
                  <div className="name">{task.name}</div>
                  <div className="meta">
                    <span className="badge category">{task.category}</span>
                  </div>
                  <div className="actions">
                    <button type="button" className="secondary-button" onClick={() => handleStartEdit(task)}>
                      Edit
                    </button>
                    <button type="button" className="secondary-button" onClick={() => handleDeleteTask(task.id)}>
                      Delete
                    </button>
                    <button type="button" className="primary-button" onClick={() => handleRestoreTask(task.id)}>
                      Restore
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <TaskList
              tasks={visibleTasks}
              activeSection={activeSection}
              onEdit={handleStartEdit}
              onDelete={handleDeleteTask}
              onUpdate={handleUpdateTask}
              onComplete={handleCompleteTask}
              onRestore={handleRestoreTask}
            />
          )}
        </section>
      )}
      </main>

      {showTaskModal ? (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal">
            <div className="modal-header">
              <div>
                <p className="eyebrow">Task editor</p>
                <h2>{editingTask ? 'Edit Task' : 'Add Task'}</h2>
              </div>
              <button type="button" className="close-button" onClick={closeModal} aria-label="Close">
                ×
              </button>
            </div>
            <TaskForm
              initialTask={editingTask ?? undefined}
              defaultSection={editingTask?.section ?? defaultSection}
              submitLabel={editingTask ? 'Save task' : 'Create task'}
              onSave={(data) => {
                if (editingTask) {
                  handleSaveTask({ ...editingTask, ...data });
                } else {
                  handleAddTask(data);
                }
              }}
              onCancel={closeModal}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default App;
