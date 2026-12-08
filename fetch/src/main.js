import { loadJson, loadJsonUrls } from "./utils/fetch";
import { cloneTemplate, delegateOn, getNode, getNodes } from "./utils/dom";
import { postJson } from './utils/fetch2';

try {
  const result = await postJson('https://poll.onivers.com/api/polls/1/vote', {
    "clientId": "e6a94150-9fe5-4cae-a76b-ea93a0eb282f",
    "optionId": 1
  });
} catch (e) {
  console.log(e.status == 409 ? 'erreur double vote' : 'autre erreur inconnue');
}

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

function makeDomPlanets(planets, movieDom) {
  const planetsDom = [];
  for (const planet of planets) {
    const tmpl = cloneTemplate('#planet-template');
    getNode('.planet-name', tmpl).textContent = planet.name;
    getNode('.planet-climate', tmpl).textContent = planet.climate;
    getNode('.planet-diameter', tmpl).textContent = planet.diameter;
    planetsDom.push(tmpl);
  }
  getNode('.planets', movieDom).replaceChildren(...planetsDom);
}

function togglePlanets(movieDom) {
  const planetsDom = getNode('.planets', movieDom);
  planetsDom.hidden = !planetsDom.hidden;
}

delegateOn('#movies', '.btn-planets', 'click', async (btn) =>  {
  const id = btn.dataset.id;
  const urls = planetsUrl[id];
  const movie = btn.closest('.movie');
  if (getNodes('.planet', movie).length > 0) {
    return togglePlanets(movie);
  }
  showLoader();
  const planets = await loadJsonUrls(urls);
  makeDomPlanets(planets, movie);
  hideLoader();
});

const movies = await loadJson('https://swapi.dev/api/films/');
makeDomMovies(movies.results);
hideLoader();

