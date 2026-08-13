import "./styles.css";
import homepageManager from "./home-page.js";
import menuManager from "./menu-page.js";
import aboutManager from "./about-page.js";

const homeBtn = document.getElementById("home");
const menuBtn = document.getElementById("menu");
const aboutBtn = document.getElementById("about");

homeBtn.addEventListener("click", () => {
    homepageManager.renderHome();
    homepageManager.switchHeader();
});

menuBtn.addEventListener("click", () => {
    menuManager.renderMenu();
    menuManager.switchHeader();
});

aboutBtn.addEventListener("click", () => {
    aboutManager.renderAbout();
    aboutManager.switchHeader();
})

homepageManager.renderHome();