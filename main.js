import { getWaves } from "./api.js";
import { renderWave } from "./render.js";
import { searchWaves } from "./search.js";
import { postWave } from "./postWave.js"
import { renderTrending } from "./trends.js";

const posts = document.querySelector("#posts");
const feedStatus = document.querySelector("#feed-status");
const retryButton = document.querySelector("#retry");
const searchInput = document.querySelector("#search");

//check if all html are selected
console.log("posts:", posts);
console.log("feedStatus:", feedStatus);
console.log("retryButton:", retryButton);
console.log("searchInput:", searchInput);

// Store all API posts here
let allWaves = [];

// Render posts
function renderFeed(waves) {
  posts.replaceChildren(...waves.map(renderWave));

  feedStatus.textContent =
    waves.length === 0 ? "No waves found." : "";
}

// Handle search
function handleSearch() {
  const query = searchInput.value.trim();

  if (query === "") {
    renderFeed(allWaves);
  } else {
    const filteredWaves = searchWaves(allWaves, query);
    renderFeed(filteredWaves);
  }
}

// Listen for search input
searchInput.addEventListener("input", handleSearch);

// Load API posts
async function loadFeed() {
  feedStatus.textContent = 'Loading waves...';
  retryButton.hidden = true;

  try {
    allWaves = await getWaves();

    renderFeed(allWaves);

    renderTrending(allWaves);

  } catch (error) {
    console.error(error);
    feedStatus.textContent =
      "Something went wrong while loading waves.";

    retryButton.hidden = false;
  }
}

retryButton.addEventListener('click', loadFeed);

loadFeed();

postWave();
