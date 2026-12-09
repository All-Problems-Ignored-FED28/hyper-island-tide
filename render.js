import { getRelativeTime } from "./time.js";

export function renderWave(wave) {
  const item = document.createElement("article");
  item.className = "post";

  const body = document.createElement("div");
  body.className = "post-content";

  const author = document.createElement("strong");

  author.textContent = wave.is_anonymous ? "Anonymous" : wave.author_name;

  const content = document.createElement("p");
  content.textContent = wave.content;

  // Time
  const relTime = document.createElement("span");

  relTime.textContent = getRelativeTime(wave.created_at);

  //merge conflit line
  body.append(author, relTime, content);
  item.append(body);

  return item;

}