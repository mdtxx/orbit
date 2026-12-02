const STORAGE_KEY = "orbit.tasks.v1";
const THEME_KEY = "orbit.theme";

const state = {
  tasks: JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"),
  filter: "all",
};

const els = {
  list: document.getElementById("taskList"),
  empty: document.getElementById("empty"),
  form: document.getElementById("addForm"),
  input: document.getElementById("taskInput"),
  counts: {
    all: document.getElementById("countAll"),
    today: document.getElementById("countToday"),
    done: document.getElementById("countDone"),
  },
  ring: document.getElementById("ring"),
  percent: document.getElementById("percent"),
  progressText: document.getElementById("progressText"),
  dateLine: document.getElementById("dateLine"),
  greet: document.getElementById("greet"),
  themeBtn: document.getElementById("themeBtn"),
  clearBtn: document.getElementById("clearBtn"),
};

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.tasks));
}

function isToday(iso) {
  const d = new Date(iso);
  const now = new Date();
  return d.toDateString() === now.toDateString();
}

function visibleTasks() {
  if (state.filter === "done") return state.tasks.filter((t) => t.done);
  if (state.filter === "today") return state.tasks.filter((t) => isToday(t.createdAt));
  return state.tasks;
}

function render() {
  const tasks = visibleTasks();
  els.list.innerHTML = "";

  for (const task of tasks) {
    const li = document.createElement("li");
    li.className = `task${task.done ? " done" : ""}`;
    li.dataset.id = task.id;

    const check = document.createElement("button");
    check.className = "check";
    check.type = "button";
    check.setAttribute("aria-label", task.done ? "Mark as not done" : "Mark as done");
    check.textContent = "✓";
    check.addEventListener("click", () => toggle(task.id));

    const text = document.createElement("span");
    text.className = "task-text";
    text.textContent = task.text;
    text.addEventListener("click", () => toggle(task.id));

    const del = document.createElement("button");
    del.className = "del";
    del.type = "button";
    del.setAttribute("aria-label", "Delete task");
    del.textContent = "×";
    del.addEventListener("click", () => remove(task.id));

    li.append(check, text, del);
    els.list.append(li);
  }

  els.empty.classList.toggle("hidden", tasks.length > 0);

  const done = state.tasks.filter((t) => t.done).length;
  const total = state.tasks.length;
  const pct = total ? Math.round((done / total) * 100) : 0;

  els.counts.all.textContent = total;
  els.counts.today.textContent = state.tasks.filter((t) => isToday(t.createdAt)).length;
  els.counts.done.textContent = done;

  els.ring.style.setProperty("--p", pct);
  els.percent.textContent = `${pct}%`;

  if (!total) {
    els.progressText.textContent = "Add your first task and start small.";
  } else if (pct === 100) {
    els.progressText.textContent = "Everything done. Take the rest of the day off.";
  } else {
    els.progressText.textContent = `${done} of ${total} done · ${total - done} left. Keep it gentle.`;
  }
}

function add(text) {
  const value = text.trim();
  if (!value) return;
  state.tasks.unshift({
    id: crypto.randomUUID(),
    text: value,
    done: false,
    createdAt: new Date().toISOString(),
  });
  save();
  render();
}

function toggle(id) {
  const task = state.tasks.find((t) => t.id === id);
  if (!task) return;
  task.done = !task.done;
  save();
  render();
}

function remove(id) {
  state.tasks = state.tasks.filter((t) => t.id !== id);
  save();
  render();
}

function setGreeting() {
  const now = new Date();
  const hour = now.getHours();
  els.greet.textContent = hour < 12 ? "morning" : hour < 18 ? "afternoon" : "evening";
  els.dateLine.textContent = now.toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem(THEME_KEY, theme);
}

els.form.addEventListener("submit", (event) => {
  event.preventDefault();
  add(els.input.value);
  els.input.value = "";
  els.input.focus();
});

document.querySelectorAll(".side-link").forEach((button) => {
  button.addEventListener("click", () => {
    state.filter = button.dataset.filter;
    document.querySelectorAll(".side-link").forEach((b) => b.classList.toggle("active", b === button));
    render();
  });
});

els.clearBtn.addEventListener("click", () => {
  state.tasks = state.tasks.filter((t) => !t.done);
  save();
  render();
});

els.themeBtn.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(next);
});

setGreeting();
setTheme(localStorage.getItem(THEME_KEY) || "light");
render();
