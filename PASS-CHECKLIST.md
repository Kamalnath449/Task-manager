# Required checks
- [x] Connect the Add button or form to add nonblank text.
- [x] Add a Delete action for each task.
- [x] Use the supplied save/load helper after changes.
- [x] Refresh and show that saved tasks return.

Optional, not required for approval: Completion toggles, categories and richer error recovery.

## Verified Test Notes

All checks were verified in the browser at `http://127.0.0.1:8765/` with zero JavaScript console errors:

1. **TEST 1 – Add Task (`Complete EdBytes Assignment`)**: Entered `"Complete EdBytes Assignment"` and clicked **Add Task** (and also verified adding via the **Enter** key). The task appeared immediately in the list, the input cleared, and counts updated. Verified HTML special characters (e.g., `<script>alert('xss')</script>`) render as plain text via `textContent` without executing.
2. **TEST 2 – Empty Input**: Submitted both an empty input and whitespace-only `"   "`. The validation message `"Please enter a task before adding."` appeared and no task was added. Enforced the 200-character limit.
3. **TEST 3 – Delete Task**: Clicked **Delete** on a single task and confirmed only that selected task was removed while remaining tasks stayed intact.
4. **TEST 4 – Local Storage & Refresh Persistence**: Added 3 tasks, confirmed `localStorage.getItem('practice-tasks')` stored the serialized JSON array, and reloaded the page. All 3 tasks remained visible automatically.
5. **TEST 5 – Persistence After Delete**: Deleted one task and reloaded the page. The deleted task did not return and the remaining tasks stayed visible.
6. **TEST 6 – Invalid Stored Data**: Tested `localStorage.setItem('practice-tasks', '{invalid-json!!')` and non-array JSON (`'{"bad":123}'`) and reloaded. The app did not crash, safely fell back to 0 tasks with the empty state visible, and also preserved backward compatibility with plain string arrays (`'["Legacy String Task"]'`).
7. **Responsive Layout & Optional Enhancements**: Verified zero horizontal overflow at mobile (`375x812`) and desktop (`1280x800`), completion checkbox toggles, pending/completed counts, and **Clear All** with inline confirmation.
