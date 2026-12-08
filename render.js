import { likeWave } from "./api.js";

function getLikeLabel(likes) {
  const likeWord = likes === 1 ? "like" : "likes";
  return `Like this wave, ${likes} ${likeWord}`;
}

export function renderWave(wave) {
  const item = document.createElement("article");
  item.className = "post";

  const body = document.createElement("div");
  body.className = "post-content";

  const author = document.createElement("strong");
  author.textContent = wave.is_anonymous ? "Anonymous" : wave.author_name;

  const content = document.createElement("p");
  content.textContent = wave.content;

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

  likeButton.addEventListener("click", async () => {
    const updatedWave = await likeWave(wave.id);

    likeCount.textContent = updatedWave.likes;
    likeButton.setAttribute("aria-label", getLikeLabel(updatedWave.likes));
    likeButton.setAttribute("aria-pressed", "true");
    likeButton.classList.add("selected");
  });

  actions.append(likeButton);
  body.append(author, content, actions);
  item.append(body);

  return item;
}
