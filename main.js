import { getWaves } from './api.js';
import { renderWave } from './render.js';
import { filterWave } from './profanityFilter.js';

const posts = document.querySelector('#posts');
const feedStatus = document.querySelector('#feed-status');
const retryButton = document.querySelector('#retry');

async function loadFeed() {
  feedStatus.textContent = 'Loading waves...';
  retryButton.hidden = true;

  try {
    const waves = await getWaves();
    posts.replaceChildren(...waves.map(filterWave).waves.map(renderWave));
    feedStatus.textContent = waves.length === 0 ? 'No waves yet.' : '';
  } catch (error) {
    console.error(error);
    feedStatus.textContent = 'Something went wrong while loading waves.';
    retryButton.hidden = false;
  }
}

retryButton.addEventListener('click', loadFeed);

loadFeed();
import { postWave } from './postWave.js';

postWave();
