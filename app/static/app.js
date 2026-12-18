const list = document.querySelector("#tasks");
const form = document.querySelector("#task-form");
const input = document.querySelector("#task-title");
const empty = document.querySelector("#empty");
const count = document.querySelector("#task-count");
const errorBox = document.querySelector("#error");

async function request(path, options = {}) {
  const response = await fetch(path, {
    headers: {"Content-Type": "application/json"},
    ...options
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.detail || `Erreur HTTP ${response.status}`);
  }
  return response.status === 204 ? null : response.json();
}

function render(tasks) {
  list.innerHTML = "";
  empty.hidden = tasks.length > 0;
  count.textContent = `${tasks.length} tâche${tasks.length > 1 ? "s" : ""}`;
  for (const task of tasks) {
    const li = document.createElement("li");
    li.className = `task ${task.completed ? "done" : ""}`;
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", "Marquer comme terminée");
    checkbox.addEventListener("change", async () => {
      try { await request(`/api/tasks/${task.id}`, {method:"PATCH", body:JSON.stringify({completed:checkbox.checked})}); await load(); }
      catch (error) { showError(error); }
    });
    const title = document.createElement("span");
    title.className = "task-title";
    title.textContent = task.title;
    const remove = document.createElement("button");
    remove.className = "delete";
    remove.textContent = "×";
    remove.setAttribute("aria-label", "Supprimer la tâche");
    remove.addEventListener("click", async () => {
      try { await request(`/api/tasks/${task.id}`, {method:"DELETE"}); await load(); }
      catch (error) { showError(error); }
    });
    li.append(checkbox, title, remove);
    list.append(li);
  }
}
function showError(error) { errorBox.textContent = error.message; }
async function load() {
  try { errorBox.textContent = ""; render(await request("/api/tasks")); }
  catch (error) { showError(error); }
}
form.addEventListener("submit", async event => {
  event.preventDefault();
  const title = input.value.trim();
  if (!title) return;
  try {
    await request("/api/tasks", {method:"POST", body:JSON.stringify({title})});
    input.value = "";
    await load();
  } catch (error) { showError(error); }
});
load();
