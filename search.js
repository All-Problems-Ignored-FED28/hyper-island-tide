export function searchWaves(waves, query) {
  const searchTerm = query.toLowerCase().trim();

  return waves.filter(wave => {
    let content = "";
    let author = "";
    let tag = "";

    if (wave.content) {
      content = wave.content.toLowerCase();
    }

    if (wave.author_name) {
      author = wave.author_name.toLowerCase();
    }

    if (wave.tag) {
      tag = wave.tag.toLowerCase();
    }

    return (
      content.includes(searchTerm) ||
      author.includes(searchTerm) ||
      tag.includes(searchTerm)
    );
  });
}