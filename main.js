import { getWaves } from "./api.js";
import { renderWave } from "./render.js";

const posts = document.querySelector("#posts");
const waves = await getWaves();

posts.append(...waves.map(renderWave));
