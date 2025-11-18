// script.js
const output = document.getElementById('output');
const base = window.location.origin;

document.getElementById('btn-full').onclick = () => load('/menu', renderMenu);
document.getElementById('btn-veg').onclick = () => load('/menu/vegetarian', renderMenu);
document.getElementById('btn-cats').onclick = () => load('/menu/categories', renderCategories);

function load(path, renderer) {
  output.innerHTML = '<p class="hint">Loading...</p>';
  fetch(base + path)
    .then(res => res.json())
    .then(data => renderer(data))
    .catch(() => output.innerHTML = '<p class="error">Failed to load data</p>');
}

function renderMenu(items) {
  const grid = document.createElement('div');
  grid.className = 'menu-grid';

  items.forEach(item => {
    const div = document.createElement('div');
    div.className = 'item';

    div.innerHTML = `
      <h3>${item.name}
        <span class="badge ${item.isVegetarian ? "" : "nonveg"}">
          ${item.isVegetarian ? "Veg" : "Non-Veg"}
        </span>
      </h3>
      <p>${item.category} • ₹${item.price}</p>
      <p>${item.description}</p>
    `;
    grid.appendChild(div);
  });

  output.innerHTML = '';
  output.appendChild(grid);
}

function renderCategories(data) {
  const list = document.createElement('ul');
  data.categories.forEach(cat => {
    const li = document.createElement('li');
    li.innerHTML = `<strong>${cat.name}</strong> - ${cat.itemCount} items`;
    list.appendChild(li);
  });
  output.innerHTML = '';
  output.appendChild(list);
}
