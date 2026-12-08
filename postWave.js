export function postWave() {
  const API_URL = "https://hyperchirp.vercel.app/api/chirps";

  const modal = document.querySelector("#post-modal");
  const form = document.querySelector("#new-post-form");
  const openButton = document.querySelector("#new-post");
  const closeButton = document.querySelector("#close-modal");
  const status = document.querySelector("#compose-status");

  openButton.addEventListener("click", () => {
    modal.showModal();
    console.log(modal.showModal);
  });

  closeButton.addEventListener("click", () => {
    modal.close();
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const data = new FormData(form);

    const wave = {
      author_name: data.get("author_name").trim(),
      author_avatar: null,
      content: data.get("content").trim(),
      tag: data.get("tag").trim() || null,
      is_anonymous: data.has("is_anonymous"),
    };

    if (!wave.author_name || !wave.content) {
      status.textContent = "Enter your name and message.";
      return;
    }

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(wave),
      });

      if (!response.ok) {
        throw new Error("Could not publish wave");
      }

      form.reset();
      status.textContent = "";
      modal.close();
    } catch (error) {
      status.textContent = "Could not publish wave.";
      console.error(error);
    }
  });
}