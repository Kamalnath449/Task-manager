/**
 * EdBytes Milestone 3 (TASK-FSD-02) - Task Management Application
 *
 * Structure:
 *   Part 1: Mandatory Core Requirements (Add, Delete, localStorage 'practice-tasks', save/load, render)
 *   Part 2: Optional Enhancements (Task completion toggle, Pending/Completed counts, Clear All, status feedback)
 */

'use strict';

// ============================================================================
// PART 1: MANDATORY CORE REQUIREMENTS
// ============================================================================

const STORAGE_KEY = 'practice-tasks';
const MAX_TASK_LENGTH = 200;

// Core DOM elements (preserving starter IDs)
const form = document.getElementById('form');
const textInput = document.getElementById('text');
const list = document.getElementById('list');
const messageEl = document.getElementById('message');

// Summary & UI state elements
const totalCountEl = document.getElementById('total-count');
const emptyStateEl = document.getElementById('empty-state');
const charCountEl = document.getElementById('char-count');

// Optional enhancement DOM elements
const pendingCountEl = document.getElementById('pending-count');
const completedCountEl = document.getElementById('completed-count');
const clearAllBtn = document.getElementById('clear-all-btn');
const clearConfirmEl = document.getElementById('clear-confirm');
const confirmClearBtn = document.getElementById('confirm-clear-btn');
const cancelClearBtn = document.getElementById('cancel-clear-btn');

let messageTimerId = null;

/**
 * Safely loads tasks from localStorage using the 'practice-tasks' key.
 * Handles invalid JSON or unexpected data shapes without crashing.
 * Supports both plain string items (starter format) and { text, completed } objects.
 * @returns {Array<{text: string, completed: boolean}>}
 */
function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }

    const normalized = [];
    for (const item of parsed) {
      if (typeof item === 'string') {
        const cleaned = item.trim().slice(0, MAX_TASK_LENGTH);
        if (cleaned.length > 0) {
          normalized.push({ text: cleaned, completed: false });
        }
      } else if (item && typeof item === 'object' && typeof item.text === 'string') {
        const cleaned = item.text.trim().slice(0, MAX_TASK_LENGTH);
        if (cleaned.length > 0) {
          normalized.push({
            text: cleaned,
            completed: Boolean(item.completed)
          });
        }
      }
    }

    return normalized;
  } catch (error) {
    // Gracefully recover if stored JSON is corrupted or invalid
    return [];
  }
}

// Application state loaded on startup
let tasks = loadTasks();

/**
 * Supplied save() helper: persists the tasks array to localStorage.
 */
function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

/**
 * Displays a status or validation message in #message.
 * @param {string} text - Message to display
 * @param {'error'|'success'|'info'} type - Visual style of the message
 * @param {boolean} autoClear - Whether to automatically clear the message after a delay
 */
function showMessage(text, type = 'info', autoClear = true) {
  if (messageTimerId !== null) {
    clearTimeout(messageTimerId);
    messageTimerId = null;
  }

  messageEl.textContent = text;
  messageEl.className = 'status-message';

  if (text) {
    messageEl.classList.add(`status-message--${type}`);
    if (autoClear) {
      messageTimerId = setTimeout(() => {
        messageEl.textContent = '';
        messageEl.className = 'status-message';
        messageTimerId = null;
      }, 3500);
    }
  }
}

/**
 * Deletes a single task by index, saves to localStorage, and re-renders.
 * @param {number} index - Index of the task to remove
 */
function deleteTask(index) {
  if (index < 0 || index >= tasks.length) {
    return;
  }

  tasks.splice(index, 1);
  save();
  hideClearConfirmation();
  render();
  showMessage('Task deleted.', 'success');
}

/**
 * Renders the task list, empty state, and task counters using safe DOM methods.
 * Uses textContent (never innerHTML) for user-entered task text.
 */
function render() {
  list.replaceChildren();

  tasks.forEach((task, index) => {
    const row = document.createElement('li');
    row.className = 'task-item';
    if (task.completed) {
      row.classList.add('task-item--completed');
    }

    // Container for optional completion checkbox + task text
    const content = document.createElement('div');
    content.className = 'task-content';

    // Optional Enhancement: Completion checkbox
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'task-checkbox';
    checkbox.checked = task.completed;
    checkbox.setAttribute('aria-label', `Mark "${task.text}" as ${task.completed ? 'pending' : 'completed'}`);
    checkbox.addEventListener('change', () => toggleTaskCompleted(index));

    // Mandatory task text rendered safely with textContent
    const taskText = document.createElement('span');
    taskText.className = 'task-text';
    taskText.textContent = task.text;

    content.append(checkbox, taskText);

    // Mandatory per-task Delete button
    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'delete-btn';
    deleteButton.textContent = 'Delete';
    deleteButton.setAttribute('aria-label', `Delete task: ${task.text}`);
    deleteButton.addEventListener('click', () => deleteTask(index));

    row.append(content, deleteButton);
    list.append(row);
  });

  // Update empty state visibility and task counts
  const hasTasks = tasks.length > 0;
  emptyStateEl.hidden = hasTasks;
  updateTaskCounts();
  updateClearAllVisibility(hasTasks);
}

/**
 * Handles adding a new task from form submission (Add Task button or Enter key).
 */
form.addEventListener('submit', (event) => {
  event.preventDefault();

  const trimmedText = textInput.value.trim();

  // Reject empty or whitespace-only tasks
  if (!trimmedText) {
    showMessage('Please enter a task before adding.', 'error', false);
    textInput.focus();
    return;
  }

  // Enforce the 200-character limit
  if (trimmedText.length > MAX_TASK_LENGTH) {
    showMessage(`Task must be ${MAX_TASK_LENGTH} characters or fewer.`, 'error', false);
    textInput.focus();
    return;
  }

  tasks.push({
    text: trimmedText,
    completed: false
  });

  save();
  textInput.value = '';
  updateCharCounter();
  hideClearConfirmation();
  render();
  showMessage('Task added successfully!', 'success');
  textInput.focus();
});

// Update character counter and clear error message while typing
textInput.addEventListener('input', () => {
  updateCharCounter();
  if (messageEl.classList.contains('status-message--error')) {
    showMessage('');
  }
});

/**
 * Updates the character counter display next to the task input.
 */
function updateCharCounter() {
  charCountEl.textContent = `${textInput.value.length} / ${MAX_TASK_LENGTH}`;
}

// ============================================================================
// PART 2: OPTIONAL ENHANCEMENTS (Separate from the 4 mandatory checks)
// ============================================================================

/**
 * Toggles the completed state of a task, saves to localStorage, and re-renders.
 * @param {number} index - Index of the task to toggle
 */
function toggleTaskCompleted(index) {
  if (index < 0 || index >= tasks.length) {
    return;
  }

  tasks[index].completed = !tasks[index].completed;
  save();
  render();
}

/**
 * Updates Total, Pending, and Completed task count badges.
 */
function updateTaskCounts() {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const pending = total - completed;

  totalCountEl.textContent = String(total);
  pendingCountEl.textContent = String(pending);
  completedCountEl.textContent = String(completed);
}

/**
 * Shows or hides the Clear All button depending on whether tasks exist.
 * @param {boolean} hasTasks
 */
function updateClearAllVisibility(hasTasks) {
  clearAllBtn.hidden = !hasTasks;
  if (!hasTasks) {
    hideClearConfirmation();
  }
}

/**
 * Hides the inline Clear All confirmation dialog.
 */
function hideClearConfirmation() {
  clearConfirmEl.hidden = true;
}

clearAllBtn.addEventListener('click', () => {
  if (tasks.length === 0) {
    return;
  }
  clearConfirmEl.hidden = false;
});

cancelClearBtn.addEventListener('click', () => {
  hideClearConfirmation();
});

confirmClearBtn.addEventListener('click', () => {
  tasks = [];
  save();
  hideClearConfirmation();
  render();
  showMessage('All tasks cleared.', 'success');
});

// ============================================================================
// INITIALIZE APPLICATION ON PAGE LOAD
// ============================================================================
updateCharCounter();
render();
