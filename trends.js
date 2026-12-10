const N_LIMIT = 5;

function getTrendingTopics(waves, limit) {
  const topics = {};

  waves.forEach((wave) => {
    if (!wave.tag) return;

    const tag = wave.tag.trim().toLowerCase();

    //Avoid empty tags
    if (!tag) return;

    //Check if the tag already exist in the topics array, if not creates new entry
    if (!topics[tag]) {
      topics[tag] = {
        tag,
        posts_count: 0,
        likes_count: 0,
      };
    }

    topics[tag].posts_count += 1;
    //if cant read wave.likes add 0 instead of undefined or null
    topics[tag].likes_count += Number(wave.likes) || 0;
  });

  //Sort by number of posts, if number of posts are equal sort by likes
  return Object.values(topics)
    .sort((a, b) =>
      b.posts_count - a.posts_count ||
      b.likes_count - a.likes_count
    )
    .slice(0, limit);
}


export function renderTrending(waves) {
  const trendContainer = document.querySelector("#trending");

  const topics = getTrendingTopics(waves, N_LIMIT);

  trendContainer.replaceChildren();

  if (topics.length === 0) {
    trendContainer.textContent = "No trending topics yet.";
    return;
  }

  topics.forEach((topic) => {
    const item = document.createElement("div");
    item.classList.add("trending-item");

    const title = document.createElement("h4");
    title.textContent = `#${topic.tag}`;

    const stats = document.createElement("p");
    stats.textContent =
      `${topic.posts_count} posts · ${topic.likes_count} likes`;

    item.append(title, stats);
    trendContainer.appendChild(item);
  });
}