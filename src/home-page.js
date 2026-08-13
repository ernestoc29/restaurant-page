import menuManager from "./menu-page.js";

import heroImage from "./images/hero.png";
import ribeye from "./images/ribeye.jpg";
import filetMignon from "./images/filet-mignon.jpg";
import wagyu from "./images/wagyu.jpg";

const homepageManager = (() => {
    function addHero(container) {
        const heroContainer = document.createElement("div");
        heroContainer.classList.add("hero");

        const leftDiv = document.createElement("div");
        leftDiv.classList.add("left");

        const heroTxt = document.createElement("h1");
        heroTxt.classList.add("hero-text");
        heroTxt.textContent = "The Best Steak in NYC";

        const tagline = document.createElement("p");
        tagline.classList.add("tagline");
        tagline.textContent = "Premium USDA Prime Beef";

        const heroBtn = document.createElement("button");
        heroBtn.id = "hero-btn";
        heroBtn.textContent = "View Menu";

        const heroImg = document.createElement("img");
        heroImg.classList.add("hero-img");
        heroImg.src = heroImage;
        heroImg.alt = "steak on a plate";

        leftDiv.append(heroTxt, tagline, heroBtn);
        heroContainer.append(leftDiv, heroImg);

        container.appendChild(heroContainer);
    }

    function addWelcome(container) {
        const welcomeContainer = document.createElement("div");
        welcomeContainer.classList.add("welcome");

        const welcomeTitle = document.createElement("p");
        welcomeTitle.classList.add("welcome-title");
        welcomeTitle.textContent = "Welcome to Steakhouse";

        const welcomeDesc = document.createElement("p");
        const lineBreak = document.createElement("br");
        welcomeDesc.classList.add("welcome-desc");
        welcomeDesc.append("Where premium cuts, exceptional service,", lineBreak, "and unforgettable evenings come together.");

        welcomeContainer.append(welcomeTitle, welcomeDesc);

        container.appendChild(welcomeContainer);
    }

    function addFeaturedDishes(container) {
        const featuredContainer = document.createElement("div");
        featuredContainer.classList.add("featured-dishes");

        const featuredTitle = document.createElement("p");
        featuredTitle.classList.add("featured-title");
        featuredTitle.textContent = "Featured Dishes";

        const featuredItemContainer = document.createElement("div");
        featuredItemContainer.classList.add("featured-item-container");
        
        const item1 = document.createElement("div");
        item1.classList.add("featured-item"); 
        const item1Img = document.createElement("img");
        item1Img.classList.add("featured-img");
        item1Img.src = ribeye;
        item1Img.alt = "ribeye steak";
        const item1Desc = document.createElement("p");
        item1Desc.classList.add("featured-desc");
        item1Desc.textContent = "Ribeye";

        const item2 = document.createElement("div");
        item2.classList.add("featured-item");
        const item2Img = document.createElement("img");
        item2Img.classList.add("featured-img");
        item2Img.src = filetMignon;
        item2Img.alt = "filet mignon"
        const item2Desc = document.createElement("p");
        item2Desc.classList.add("featured-desc");
        item2Desc.textContent = "Filet Mignon"

        const item3 = document.createElement("div");
        item3.classList.add("featured-item");
        const item3Img = document.createElement("img");
        item3Img.classList.add("featured-img");
        item3Img.src = wagyu;
        item3Img.alt = "wagyu steak"
        const item3Desc = document.createElement("p");
        item3Desc.classList.add("featured-desc");
        item3Desc.textContent = "Wagyu"

        item1.append(item1Img, item1Desc);
        item2.append(item2Img, item2Desc);
        item3.append(item3Img, item3Desc);

        featuredItemContainer.append(item1, item2, item3);

        featuredContainer.append(featuredTitle, featuredItemContainer);

        container.appendChild(featuredContainer);
    }

    function addOpening(container) {
        const openingContainer = document.createElement("div");
        openingContainer.classList.add("opening");

        const openingTitle = document.createElement("h2");
        openingTitle.classList.add("opening-title");
        openingTitle.textContent = "Opening Hours";

        const openingRow1 = document.createElement("div");
        openingRow1.classList.add("opening-row");
        
        const weekdays = document.createElement("p");
        weekdays.textContent = "Monday - Friday";

        const weekdayTimes = document.createElement("p");
        weekdayTimes.textContent = "11:00 AM - 10:00 PM";

        const openingRow2 = document.createElement("div");
        openingRow2.classList.add("opening-row");

        const weekends = document.createElement("p");
        weekends.textContent = "Saturday - Sunday";

        const weekendTimes = document.createElement("p");
        weekendTimes.textContent = "10:00 AM - 11:00 PM";

        openingRow1.append(weekdays, weekdayTimes);
        openingRow2.append(weekends, weekendTimes);

        openingContainer.append(openingTitle, openingRow1, openingRow2);

        container.appendChild(openingContainer);
    }

    function attachEventListener(container) {
        const heroMenuBtn = container.querySelector("#hero-btn");
        heroMenuBtn.addEventListener("click", () => {
            menuManager.renderMenu();
            menuManager.switchHeader();
        })
    }

    function switchHeader() {
        const headerBtns = document.querySelectorAll(".tabs");
        const homeBtn = document.getElementById("home");

        headerBtns.forEach(btn => {
            btn.classList.remove("active");
        });

        homeBtn.classList.add("active");
    }

    function renderHome() {
        const content = document.querySelector("#content");
        content.innerHTML = "";

        const home = document.createElement("div");
        home.classList.add("home");

        content.appendChild(home);

        addHero(home);
        addWelcome(home);
        addFeaturedDishes(home);
        addOpening(home);
        attachEventListener(home);
    }

    return { renderHome, switchHeader }
})();

export default homepageManager;