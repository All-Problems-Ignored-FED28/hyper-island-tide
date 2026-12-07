"use strict";

// 1. Configuration and application state
const API_URL = "https://hyperchirp.vercel.app/api/chirps";
const posts = [];
let currentView = "Home";
let currentTab = "all";
let loading = false;
let loadError = false;

// 2. DOM elements
const feed = document.querySelector("#posts");
const searchInput = document.querySelector("#search");
const navButtons = document.querySelectorAll(".nav");
const tabButtons = document.querySelectorAll(".tab");
const postModal = document.querySelector("#post-modal");
const newPostForm = document.querySelector("#new-post-form");
const closeModal = document.querySelector("#close-modal");

// 3. Helpers
function createElement(tag, className = "", text = "") {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

function createButton(text, onClick, selected = null) {
  const button = createElement("button", "", text);
  button.type = "button";
  if (selected !== null) {
      button.classList.toggle("selected", selected);
  }
  button.addEventListener("click", onClick);
  return button;
}

function formatTime(value) {
  const timestamp = new Date(value).getTime();
  if (!value || !Number.isFinite(timestamp)) return "";
  const minutes = Math.max(0, Math.floor((Date.now() - timestamp) / 60000));
  if (minutes < 1) return "now";
  if (minutes < 60) return `${minutes}m`;
  if (minutes < 1440) return `${Math.floor(minutes / 60)}h`;
  return `${Math.floor(minutes / 1440)}d`;
}

// 5. Fetch posts from the external API (GET only)
async function fetchPosts() {
  if (loading) return;
  loading = true;
  loadError = false;
  renderPosts();
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error("Expected an array of chirps");
    const remotePosts = data.filter(item => item && typeof item === "object").map(normalizePost);
    posts.splice(0, posts.length, ...remotePosts);
  } catch (error) {
      console.error("Unable to fetch chirps:", error);
      loadError = true;
  } finally {
      loading = false;
      renderPosts();
  }
}

// 7. Build the post interface safely using textContent
function createAvatar(post) {
  const avatar = createElement("span", `avatar`, post.name[0].toUpperCase());
  if (typeof post.avatar === "string" && /^https?:\/\//i.test(post.avatar)) {
    const image = createElement("img", "avatar-image");
    image.addEventListener("load", () => avatar.replaceChildren(image));
    image.src = post.avatar;
  }
  return avatar;
}

function createPost(post) {
  const article = createElement("article", "post");
  const content = createElement("div", "post-content");
  const time = formatTime(post.createdAt);
  content.append(
    createElement("strong", "", post.name),
    createElement("span", "meta", ` @${post.handle}${time ? ` · ${time}` : ""}`),
    createElement("p", "", post.text)
  );
  if (post.topic) content.append(createElement("p", "post-tag", `#${post.topic}`));
//   const actions = createElement("div", "actions");
//   actions.append(
//     createButton(`♧ ${post.comments.length || ""}`, () => addComment(post)),
//     createButton(`${post.liked ? "♥" : "♡"} ${post.likes}`, () => toggleLike(post), post.liked)
//   );
//   content.append(actions);
//   post.comments.forEach(comment => content.append(createElement("p", "meta", `You: ${comment}`)));
  article.append(createAvatar(post), content);
  return article;
}

// // 8. Filter and render the feed
// function filterPosts() {
//   const query = searchInput.value.trim().toLowerCase().replace(/^#/, "");
//   return posts.filter(post => {
//     const searchable = [post.name, post.handle, post.text, post.topic].join(" ").toLowerCase();
//     return  searchable.includes(query);
//   });
// }

function renderPosts() {
  feed.replaceChildren();
  if (loading) feed.append(createElement("p", "empty", "Loading posts..."));
  if (loadError) {
    const message = createElement("div", "empty", "Unable to load API posts. ");
    const retry = createButton("Try again", fetchPosts);
    retry.classList.add("retry");
    message.append(retry);
    feed.append(message);
  }
//   const visiblePosts = filterPosts();
     const visiblePosts = posts;
  if (!visiblePosts.length && !loading && !loadError) {
    const message = "No posts found.";
    feed.append(createElement("p", "empty", message));
  }
  visiblePosts.forEach(post => feed.append(createPost(post)));
}

// 4. Convert API data to the local post format
function normalizePost(chirp) {
  const anonymous = chirp.is_anonymous === true;
  const name = anonymous ? "Anonymous" : String(chirp.author_name || "Anonymous");
  return {
      id: chirp.id,
      name,
      handle: name.toLowerCase().replace(/\s+/g, "_"),
      createdAt: chirp.created_at,
      text: String(chirp.content ?? ""),
      avatar: anonymous ? null : chirp.author_avatar,
      topic: String(chirp.tag ?? "").replace(/^#/, ""),
      likes: Math.max(0, Number(chirp.likes) || 0),
      liked: false,
      comments: [],
      local: false
  };
}

// // 6. Post interactions (local only)
// function toggleLike(post) {
//   post.liked = !post.liked;
//   post.likes += post.liked ? 1 : -1;
//   renderPosts();
// }

// function addComment(post) {
//   const comment = prompt("Write a comment:");
//   if (!comment?.trim()) return;
//   post.comments.push(comment.trim());
//   renderPosts();
// }

// // 9. Navigation and search
// function navigate(view, tab = "all", query = "") {
//   currentView = view;
//   currentTab = tab;
//   searchInput.value = query;
//   tabButtons.forEach(button => button.classList.toggle("active", button.dataset.tab === tab));
//   renderPosts();
// }

function getPostData() {

    const data = new FormData(newPostForm);
    const newPost = {
        author_name: data.get("author_name").trim(),
        author_avatar: null,
        content: data.get("content").trim(),
        tag: data.get("tag").trim() || null,
        is_anonymous: data.has("is_anonymous")
    };
    return newPost;
}
newPostForm.addEventListener("submit", publishPost);

async function publishPost(event) {

    event.preventDefault();
    const newPost = getPostData();
    const status = document.querySelector("#compose-status");
    const submitButton = newPostForm.querySelector('button[type="submit"]');

    if (!newPost.author_name || !newPost.content) {
        status.textContent = "Enter your name and message.";
        return;}
    try {

        submitButton.disabled = true;
        status.textContent = "Publishing...";
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newPost)
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        newPostForm.reset();
        status.textContent = "";
        postModal.close();
        // navigate("Home");
        await fetchPosts();
    } catch (error) {

        status.textContent = "Unable to publish post.";
        console.error(error);
    } finally {
        submitButton.disabled = false;
    }
}

// 11. Event listeners and initialization
// tabButtons.forEach(button => button.addEventListener("click", () => navigate("Home", button.dataset.tab)));
document.querySelector("#new-post").addEventListener("click", () => {postModal.showModal();});
closeModal.addEventListener("click", () => {postModal.close();});
// searchInput.addEventListener("input", () => navigate("Search", "all", searchInput.value));
// document.querySelectorAll(".trending button").forEach(button => {button.addEventListener("click", () => navigate("Search", "all", button.textContent.trim()));});
postModal.addEventListener("cancel", event => {if (closeModal.disabled) {event.preventDefault();}});

fetchPosts();


