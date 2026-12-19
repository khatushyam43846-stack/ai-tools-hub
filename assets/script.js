
const search = document.getElementById('search');
const cards = [...document.querySelectorAll('.card')];
const filters = [...document.querySelectorAll('.filter')];
const empty = document.getElementById('empty');

let activeCategory = 'All';
let activeCategories = ['All'];

function updateTools() {
  const query = search ? search.value.toLowerCase().trim() : '';
  let count = 0;

  cards.forEach(card => {
    const categoryMatch =
      activeCategory === 'All' ||
      activeCategories.includes(card.dataset.cat);

    const searchMatch =
      (card.innerText + ' ' + (card.dataset.name || ''))
        .toLowerCase()
        .includes(query);

    const show = categoryMatch && searchMatch;
    card.style.display = show ? 'flex' : 'none';

    if (show) count++;
  });

  if (empty) {
    empty.style.display = count ? 'none' : 'block';
  }
}

filters.forEach(button => {
  button.addEventListener('click', () => {
    filters.forEach(item => item.classList.remove('active'));

    button.classList.add('active');
    activeCategory = button.dataset.cat;
    activeCategories = [activeCategory];

    updateTools();
  });
});

const homeCategoryMap = {
  'Productivity': ['Productivity'],
  'Design': ['Images'],
  'Video & Audio': ['Video', 'Audio'],
  'Developer': ['Productivity'],
  'Education': ['Research', 'Writing'],
  'Business': ['Productivity', 'Writing']
};

document.querySelectorAll('.home-category').forEach(link => {
  link.addEventListener('click', () => {
    const label = link.querySelector('b')?.textContent.trim();

    activeCategories = homeCategoryMap[label] || ['All'];
    activeCategory = label;

    filters.forEach(item => item.classList.remove('active'));

    const matchingFilter = filters.find(item =>
      activeCategories.length === 1 &&
      item.dataset.cat === activeCategories[0]
    );

    if (matchingFilter) {
      matchingFilter.classList.add('active');
    }

    updateTools();
  });
});

if (search) {
  search.addEventListener('input', updateTools);

  const searchButton = document.getElementById('searchBtn');

  if (searchButton) {
    searchButton.addEventListener('click', updateTools);
  }
}

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navlinks');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');

    menuButton.setAttribute(
      'aria-expanded',
      String(isOpen)
    );
  });
}
