import { likeWave } from "./api.js";
import { filterWave } from "./profanityFilter.js";

const STORAGE_KEY = "likedWaves";

function getLikeLabel(likes) {
  const likeWord = likes === 1 ? "like" : "likes";
  return `Like this wave, ${likes} ${likeWord}`;
}

function getLikedWaves() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
  } catch {
    return [];
  }
}

function saveLikedWave(id) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...getLikedWaves(), id]));
}

function showLikeStatus(message) {
  document.querySelector("#like-status").textContent = message;
}
import { getRelativeTime } from "./time.js";

export function renderWave(wave) {
  wave = filterWave(wave);
  const item = document.createElement('article');
  item.className = 'post';

 // add avatar updated
  const avatar = document.createElement("div");
  avatar.className = "avatar";

  if (wave.is_anonymous) {
    avatar.textContent = '?';
    avatar.classList.add('anonymous-avatar');
  } else {
    avatar.textContent = wave.author_name.charAt(0).toUpperCase();
  }
  // ----------------------
  const body = document.createElement('div');
  body.className = 'post-content';

  const author = document.createElement("strong");

  author.textContent = wave.is_anonymous ? "Anonymous" : wave.author_name;

  const tag = document.createElement("p");

  const content = document.createElement('p');
  content.textContent = wave.content;

  console.log("tag element: " + tag);

  const actions = document.createElement("div");
  actions.className = "actions";

  const likeButton = document.createElement("button");
  likeButton.type = "button";
  const likeIcon = document.createElement("span");
  likeIcon.className = "material-symbols-rounded";
  likeIcon.setAttribute("aria-hidden", "true");
  likeIcon.textContent = "favorite";
  const likeCount = document.createTextNode(wave.likes);
  likeButton.append(likeIcon, likeCount);
  likeButton.setAttribute("aria-label", getLikeLabel(wave.likes));
  likeButton.setAttribute("aria-pressed", "false");

  function markAsLiked() {
    likeButton.disabled = true;
    likeButton.setAttribute("aria-pressed", "true");
    likeButton.classList.add("selected");
  }

  if (getLikedWaves().includes(wave.id)) {
    markAsLiked();
  }

  likeButton.addEventListener("click", async () => {
    likeButton.disabled = true;
    showLikeStatus("");

    try {
      const updatedWave = await likeWave(wave.id);

      likeCount.textContent = updatedWave.likes;
      likeButton.setAttribute("aria-label", getLikeLabel(updatedWave.likes));
      saveLikedWave(wave.id);
      markAsLiked();
    } catch (error) {
      console.error(error);
      likeButton.disabled = false;
      showLikeStatus("Could not like the wave. Please try again.");
    }
  });

  actions.append(likeButton);
  body.append(author, content, actions);
  item.append(body);
  // Time
  const relTime = document.createElement("span");

  relTime.textContent = getRelativeTime(wave.created_at);

  if (wave.tag != null) {
    tag.className = "post-tag";
    tag.textContent = `#${wave.tag}`;
  }

  body.append(author, relTime, content, tag);

  item.append(avatar,body);

  return item;

}
