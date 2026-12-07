export function renderWave(wave) {
  const item = document.createElement("article");
  item.className = "post";

  const body = document.createElement("div");
  body.className = "post-content";

  const author = document.createElement("strong");
  author.textContent = wave.is_anonymous ? "Anonymous" : wave.author_name;

  const content = document.createElement("p");
  content.textContent = wave.content;

  body.append(author, content);
  item.append(body);

  return item;
}
