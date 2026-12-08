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
  likeButton.append(likeIcon, document.createTextNode(wave.likes));
  const likeWord = wave.likes === 1 ? "like" : "likes";
  likeButton.setAttribute("aria-label", `Like this wave, ${wave.likes} ${likeWord}`);

  actions.append(likeButton);
  body.append(author, content, actions);
  item.append(body);

  return item;
}
