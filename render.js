import { getRelativeTime } from "./time.js";

export function renderWave(wave) {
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

  const content = document.createElement('p');
  content.textContent = wave.content;

  // Time
  const relTime = document.createElement("span");

  relTime.textContent = getRelativeTime(wave.created_at);

  //merge conflit line
  body.append(author, relTime, content);
  item.append(body,avatar);

  return item;

}
