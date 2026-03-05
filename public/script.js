import { debounce } from './debounce.js';
import { throttle } from './throttle.js';

const searchInput = document.getElementById("searchInput");
const result = document.getElementById("result");
const card = document.getElementById("card");

const debounceBtn = document.getElementById("toggleDebounce");
const throttleBtn = document.getElementById("toggleThrottle");

let debounceEnabled = true;
let throttleEnabled = true;

function handleSearch(e) {
    const query = e.target.value;
    if (query.trim() === "") {
        result.textContent = "";
        return;
    }
    result.textContent = `Searching for: ${query}`;
}

const debounceSearch = debounce(handleSearch, 1000);

searchInput.addEventListener("input", (e) => {
    if (debounceEnabled) {
        result.textContent = "Fetching data.....";
        debounceSearch(e);
    } else {
        handleSearch(e);
    }
});


debounceBtn.addEventListener("click", () => {
    debounceEnabled = !debounceEnabled;
    debounceBtn.textContent = debounceEnabled ? "ON" : "OFF";
    debounceBtn.classList.toggle("bg-green-200", debounceEnabled);
    debounceBtn.classList.toggle("bg-red-200", !debounceEnabled);
});

function handleMouseOver() {
    console.log("Mouse over detected on card");
    result.textContent = "Mouse over detected!";
}


const throttledMouseOver = throttle(handleMouseOver, 1000);


card.addEventListener("mouseover", (e) => {
    if (throttleEnabled) {
        throttledMouseOver(e);
    } else {
        handleMouseOver(e);
    }
});


throttleBtn.addEventListener("click", () => {
    throttleEnabled = !throttleEnabled;
    throttleBtn.textContent = throttleEnabled ? "ON" : "OFF";
    throttleBtn.classList.toggle("bg-green-200", throttleEnabled);
    throttleBtn.classList.toggle("bg-red-200", !throttleEnabled);
});