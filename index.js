import './style.css';


function createItemMarkup(item) {
  return `
    <li class="result-item">
      <h3>${item.title}</h3>
      <p>${item.body}</p>
    </li>
  `;
}


async function fetchData(query) {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts`);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const data = await response.json();
    return data.filter(item => item.title.includes(query));
  } catch (error) {
    console.error('Помилка запиту:', error);
    return [];
  }
}


function renderResults(items) {
  const resultsContainer = document.querySelector('.results');
  resultsContainer.innerHTML = '';
  items.forEach(item => {
    resultsContainer.insertAdjacentHTML('beforeend', createItemMarkup(item));
  });
}


function renderEmpty() {
  const resultsContainer = document.querySelector('.results');
  resultsContainer.innerHTML = '<li>No results found</li>';
}

const form = document.querySelector('.search-form');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const query = e.target.query.value.trim();
  if (!query) return;

  const data = await fetchData(query);
  if (data.length > 0) {
    renderResults(data);
  } else {
    renderEmpty();
  }
});
