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





// 11. PostWave function for submission of new posts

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
newPostForm.addEventListener("submit", postWave);

async function postWave(event) {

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



