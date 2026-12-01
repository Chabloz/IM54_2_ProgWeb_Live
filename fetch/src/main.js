// fetch('https://chabloz.eu/sw/info.php?id=18')
//   .then(resp => resp.json())
//   .then(client => console.log(client));
// console.log('test');
//
// async function loadClient(id) {
//   const resp = await fetch('https://chabloz.eu/sw/info.php?id=' + id);
//   const client = await resp.json();
//   return client;
// }

// loadClient(17).then(client => console.log(client));
// loadClient(18).then(client => console.log(client));
// loadClient(19).then(client => console.log(client));
// console.log('test');

import { loadJson } from "./utils/fetch";
import { cloneTemplate, delegateOn, getNode } from "./utils/dom";

const planetsUrl = {};

function makeDomMovies(movies) {
  for (const movie of movies) {
    const tmpl = cloneTemplate("#movie-template");
    const title = movie.title;
    // Save all planets urls for later use in a global state
    planetsUrl[movie.episode_id] = movie.planets;
    // Save data (episode_id) on the btn for later use
    getNode('.btn-planets', tmpl).dataset.id = movie.episode_id;
    getNode('.movie-name', tmpl).textContent = title;
    getNode("#movies").append(tmpl);
  }
}

function hideLoader() {
  getNode('#fetch-loader').setAttribute('hidden', true);
}

function showLoader() {
  getNode('#fetch-loader').removeAttribute('hidden');
}

const movies = await loadJson('https://swapi.dev/api/films/');
makeDomMovies(movies.results);
hideLoader();

delegateOn('#movies', '.btn-planets', 'click', (btn) =>  {
  const id = btn.dataset.id;
  const urls = planetsUrl[id];
  console.log(urls);
  showLoader();
})

