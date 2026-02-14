const addBtn = document.getElementById('add-film-btn');
const filmInput = document.getElementById('film-input');
const filmList = document.getElementById('film-list');

document.addEventListener('DOMContentLoaded', loadFilms);

function getCurrentDate() {
  const today = new Date();
  return today.toLocaleDateString();
}

function saveToStorage(films) {
  localStorage.setItem('films', JSON.stringify(films));
}

function getFromStorage() {
  return JSON.parse(localStorage.getItem('films')) || [];
}

function loadFilms() {
  const films = getFromStorage();
  films.forEach(film => createFilmElement(film));
}

function createFilmElement(film) {
  const li = document.createElement('li');

  const infoDiv = document.createElement('div');
  
  const title = document.createElement('strong');
  title.textContent = film.title;

  const date = document.createElement('small');
  date.textContent = `Ajouté le : ${film.date}`;

  const seenNote = document.createElement('span');
  seenNote.textContent = film.seen ? " ✔ Déjà vu" : "";
  seenNote.classList.add('seen-note');

  infoDiv.appendChild(title);
  infoDiv.appendChild(document.createElement('br'));
  infoDiv.appendChild(date);
  infoDiv.appendChild(document.createElement('br'));
  infoDiv.appendChild(seenNote);

  // 👉 Clique sur le film pour basculer "Déjà vu"
  li.addEventListener('click', () => {
    film.seen = !film.seen;
    updateFilmStatus(film.title, film.seen);
  });

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = "❌";
  deleteBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // empêche le clic de déclencher "déjà vu"
    deleteFilm(film.title);
  });

  li.appendChild(infoDiv);
  li.appendChild(deleteBtn);

  filmList.appendChild(li);
}

function addFilm() {
  const title = filmInput.value.trim();
  if (!title) return;

  const films = getFromStorage();

  const newFilm = {
    title: title,
    seen: false,
    date: getCurrentDate()
  };

  films.push(newFilm);
  saveToStorage(films);

  filmInput.value = '';
  updateFilms();
}

function deleteFilm(title) {
  let films = getFromStorage();
  films = films.filter(film => film.title !== title);
  saveToStorage(films);
  updateFilms();
}

function updateFilmStatus(title, seenStatus) {
  let films = getFromStorage();
  films = films.map(film => 
    film.title === title ? { ...film, seen: seenStatus } : film
  );
  saveToStorage(films);
  updateFilms();
}

function updateFilms() {
  filmList.innerHTML = '';
  loadFilms();
}

addBtn.addEventListener('click', addFilm);

filmInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    addFilm();
  }
});
