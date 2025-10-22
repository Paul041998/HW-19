const details = document.querySelector(".details");
const loadMoreButtons = document.querySelectorAll(".loadMore");

const state = {
  people: "https://swapi.dev/api/people/",
  planets: "https://swapi.dev/api/planets/",
  starships: "https://swapi.dev/api/starships/",
};



function loadData(type) {
  fetch(state[type])
    .then((res) => res.json())
    .then((data) => {
      showList(data.results, type);
      state[type] = data.next;
      toggleLoadMore(type, data.next);
    })
    .catch((err) => console.error(`Помилка при завантаженні ${type}:`, err));
}

function showList(items, type) {
  const list = document.querySelector(`.${type}-list`);
  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item.name || item.title;
    li.addEventListener("click", () => showDetails(item, type));
    list.appendChild(li);
  });
}

function showDetails(item, type) {
  details.classList.remove("hidden");

  const entries = Object.entries(item)
    .map(([key, value]) => `<p><strong>${key}:</strong> ${value}</p>`)
    .join("");

  details.innerHTML = `
    <h3>${item.name || item.title}</h3>
    <p><em>Category: ${type}</em></p>
    ${entries}
  `;

  window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
}

loadMoreButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const type = btn.dataset.type;
    if (state[type]) loadData(type);
  });
});

function toggleLoadMore(type, next) {
  const btn = document.querySelector(`.loadMore[data-type="${type}"]`);
  if (next) {
    btn.classList.remove("hidden");
  } else {
    btn.classList.add("hidden");
  }
}
