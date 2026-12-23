import { useEffect, useMemo, useRef, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import "./todo.css";

const STORAGE_KEY = "react_todo_tasks_v2";
const THEME_KEY = "react_todo_theme";

const PRIORITY_RANK = { high: 0, medium: 1, low: 2 };

export default function Todo() {
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // Fallback to default starter task
    }
    return [
      {
        id: uuidv4(),
        task: "Sample Task — try editing or marking me done",
        isDone: false,
        priority: "medium",
        category: "Personal",
        dueDate: "",
        createdAt: Date.now(),
      },
    ];
  });

  const [newTask, setNewTask] = useState("");
  const [priority, setPriority] = useState("medium");
  const [category, setCategory] = useState("Personal");
  const [dueDate, setDueDate] = useState("");

  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem(THEME_KEY) === "dark";
  });

  const [deletedItem, setDeletedItem] = useState(null);
  const undoTimerRef = useRef(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    localStorage.setItem(THEME_KEY, darkMode ? "dark" : "light");
  }, [darkMode]);

  useEffect(() => {
    return () => {
      if (undoTimerRef.current) clearTimeout(undoTimerRef.current);
    };
  }, []);

  const addTodo = (e) => {
    e?.preventDefault();
    const trimmed = newTask.trim();
    if (!trimmed) return;

    const item = {
      id: uuidv4(),
      task: trimmed,
      isDone: false,
      priority,
      category,
      dueDate,
      createdAt: Date.now(),
    };

    setTodos((prev) => [item, ...prev]);
    setNewTask("");
    setDueDate("");
  };

  const deleteTodo = (id) => {
    const target = todos.find((t) => t.id === id);
    setTodos((prev) => prev.filter((t) => t.id !== id));

    if (target) {
      setDeletedItem(target);
      if (undoTimerRef.current) clearTimeout(undoTimerRef.current);
      undoTimerRef.current = setTimeout(() => setDeletedItem(null), 4500);
    }
  };

  const undoDelete = () => {
    if (!deletedItem) return;
    setTodos((prev) => [deletedItem, ...prev]);
    setDeletedItem(null);
    if (undoTimerRef.current) clearTimeout(undoTimerRef.current);
  };

  const toggleDone = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, isDone: !todo.isDone } : todo
      )
    );
  };

  const upperCaseOne = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, task: todo.task.toUpperCase() } : todo
      )
    );
  };

  const upperCaseAll = () => {
    setTodos((prev) =>
      prev.map((todo) => ({ ...todo, task: todo.task.toUpperCase() }))
    );
  };

  const toggleAllDone = () => {
    const allDone = todos.length > 0 && todos.every((t) => t.isDone);
    setTodos((prev) => prev.map((todo) => ({ ...todo, isDone: !allDone })));
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((todo) => !todo.isDone));
  };

  const startEdit = (todo) => {
    setEditingId(todo.id);
    setEditingText(todo.task);
  };

  const saveEdit = (id) => {
    const trimmed = editingText.trim();
    if (!trimmed) return;
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, task: trimmed } : todo))
    );
    setEditingId(null);
    setEditingText("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingText("");
  };

  const stats = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter((t) => t.isDone).length;
    const active = total - completed;
    const pct = total === 0 ? 0 : Math.round((completed / total) * 100);
    return { total, completed, active, pct };
  }, [todos]);

  const visibleTodos = useMemo(() => {
    const q = search.trim().toLowerCase();
    return todos
      .filter((t) => {
        if (filter === "active" && t.isDone) return false;
        if (filter === "completed" && !t.isDone) return false;
        if (q && !t.task.toLowerCase().includes(q) && !t.category.toLowerCase().includes(q)) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "priority") {
          return PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
        }
        if (sortBy === "dueDate") {
          if (!a.dueDate && !b.dueDate) return 0;
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return a.dueDate.localeCompare(b.dueDate);
        }
        return b.createdAt - a.createdAt;
      });
  }, [todos, filter, search, sortBy]);

  const todayStr = new Date().toISOString().split("T")[0];
  const allCompleted = todos.length > 0 && todos.every((t) => t.isDone);

  return (
    <div className={`todo-page ${darkMode ? "dark" : ""}`}>
      <div className="todo-container">
        <header className="todo-header">
          <div>
            <h1>TaskFlow</h1>
            <p className="todo-subtitle">Stay organized, focused, and on schedule.</p>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setDarkMode((prev) => !prev)}
          >
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>
        </header>

        <section className="stats-card" aria-label="Task statistics">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-label">Total</div>
              <div className="stat-value">{stats.total}</div>
            </div>
            <div className="stat-item">
              <div className="stat-label">Active</div>
              <div className="stat-value">{stats.active}</div>
            </div>
            <div className="stat-item">
              <div className="stat-label">Completed</div>
              <div className="stat-value">{stats.completed}</div>
            </div>
          </div>
          <div className="progress-wrap">
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${stats.pct}%` }} />
            </div>
            <span className="progress-pct">{stats.pct}%</span>
          </div>
        </section>

        <form className="composer-card" onSubmit={addTodo}>
          <div className="composer-main">
            <input
              type="text"
              className="composer-input"
              placeholder="What needs to get done?"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
            />
            <button type="submit" className="primary-btn">
              + Add Task
            </button>
          </div>

          <div className="composer-meta">
            <select
              className="control-select"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              aria-label="Priority"
            >
              <option value="high">High Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="low">Low Priority</option>
            </select>

            <select
              className="control-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              aria-label="Category"
            >
              <option value="Personal">Personal</option>
              <option value="Work">Work</option>
              <option value="Study">Study</option>
              <option value="Other">Other</option>
            </select>

            <input
              type="date"
              className="control-input"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              aria-label="Due date"
            />
          </div>
        </form>

        <div className="toolbar">
          <div className="filter-tabs" role="tablist">
            {["all", "active", "completed"].map((tab) => (
              <button
                key={tab}
                type="button"
                className={`tab-btn ${filter === tab ? "active" : ""}`}
                onClick={() => setFilter(tab)}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          <input
            type="search"
            className="control-input search-input"
            placeholder="Search tasks or categories..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="control-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort tasks"
          >
            <option value="newest">Sort: Newest</option>
            <option value="priority">Sort: Priority</option>
            <option value="dueDate">Sort: Due Date</option>
          </select>
        </div>

        {visibleTodos.length === 0 ? (
          <div className="empty-state">
            <h3>No tasks found</h3>
            <p>
              {todos.length === 0
                ? "Add your first task above to get started."
                : "Try changing your filter or search query."}
            </p>
          </div>
        ) : (
          <ul className="task-list">
            {visibleTodos.map((todo) => {
              const isOverdue =
                todo.dueDate && !todo.isDone && todo.dueDate < todayStr;
              const isEditing = editingId === todo.id;

              return (
                <li
                  key={todo.id}
                  className={`task-item priority-${todo.priority} ${
                    todo.isDone ? "done" : ""
                  }`}
                >
                  <div className="task-left">
                    <button
                      type="button"
                      className={`check-btn ${todo.isDone ? "checked" : ""}`}
                      onClick={() => toggleDone(todo.id)}
                      aria-label={
                        todo.isDone ? "Mark as active" : "Mark as completed"
                      }
                    >
                      {todo.isDone ? "✓" : ""}
                    </button>

                    <div className="task-content">
                      {isEditing ? (
                        <div className="edit-row">
                          <input
                            type="text"
                            className="edit-input"
                            value={editingText}
                            autoFocus
                            onChange={(e) => setEditingText(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") saveEdit(todo.id);
                              if (e.key === "Escape") cancelEdit();
                            }}
                          />
                          <button
                            type="button"
                            className="mini-btn"
                            onClick={() => saveEdit(todo.id)}
                          >
                            Save
                          </button>
                          <button
                            type="button"
                            className="mini-btn"
                            onClick={cancelEdit}
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <>
                          <span className="task-text">{todo.task}</span>
                          <div className="task-badges">
                            <span className={`badge badge-${todo.priority}`}>
                              {todo.priority.toUpperCase()}
                            </span>
                            <span className="badge">{todo.category}</span>
                            {todo.dueDate && (
                              <span
                                className={`badge ${
                                  isOverdue ? "badge-overdue" : ""
                                }`}
                              >
                                {isOverdue ? "Overdue: " : "Due: "}
                                {todo.dueDate}
                              </span>
                            )}
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  {!isEditing && (
                    <div className="task-actions">
                      <button
                        type="button"
                        className="mini-btn"
                        onClick={() => startEdit(todo)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="mini-btn"
                        onClick={() => upperCaseOne(todo.id)}
                      >
                        AA
                      </button>
                      <button
                        type="button"
                        className="mini-btn danger"
                        onClick={() => deleteTodo(todo.id)}
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}

        {todos.length > 0 && (
          <div className="bulk-bar">
            <div className="bulk-group">
              <button type="button" className="icon-btn" onClick={upperCaseAll}>
                Uppercase All
              </button>
              <button type="button" className="icon-btn" onClick={toggleAllDone}>
                {allCompleted ? "Unmark All" : "Done All"}
              </button>
            </div>

            {stats.completed > 0 && (
              <button
                type="button"
                className="icon-btn"
                onClick={clearCompleted}
              >
                Clear Completed ({stats.completed})
              </button>
            )}
          </div>
        )}
      </div>

      {deletedItem && (
        <div className="toast" role="status">
          <span>Deleted &ldquo;{deletedItem.task}&rdquo;</span>
          <button type="button" onClick={undoDelete}>
            Undo
          </button>
        </div>
      )}
    </div>
  );
}