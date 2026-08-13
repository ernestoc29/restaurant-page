import restaurantPhoto from "./images/restaurant-interior.jpg";

const aboutManager = (() => {
    function addPhoto(container) {
        const title = document.createElement("h2");
        title.classList.add("about-title");
        title.textContent = "About Us";

        const image = document.createElement("img");
        image.classList.add("restaurant-photo");
        image.src = restaurantPhoto;
        image.alt = "restaurant photo";

        container.append(title, image);
    }

    function addStory(container) {
        const div = document.createElement("div");
        div.classList.add("story");

        const header = document.createElement("h3");
        header.classList.add("story-header");
        header.textContent = "Our Story";

        const para = document.createElement("p");
        para.classList.add("story-para");
        para.textContent = "Founded with a passion for exceptional food and timeless hospitality, Steakhouse brings together premium cuts, fresh ingredients, and a warm dining atmosphere. Every dish is carefully prepared to create an experience worth coming back to.";

        div.append(header, para);

        container.appendChild(div);
    }

    function addVisit(container) {
        const div = document.createElement("div");
        div.classList.add("visit");

        const header = document.createElement("h3");
        header.classList.add("visit-header");
        header.textContent = "Visit Us";

        const address = document.createElement("address");
        address.classList.add("location");
        const br = document.createElement("br");
        address.append("123 Main Street, Anytown, ST 12345", br, "example@email.com");

        div.append(header, address);

        container.append(div);
    }

    function switchHeader() {
        const headerBtns = document.querySelectorAll(".tabs");
        const aboutBtn = document.getElementById("about");

        headerBtns.forEach(btn => {
            btn.classList.remove("active");
        });

        aboutBtn.classList.add("active");
    }

    function renderAbout() {
        const content = document.querySelector("#content");
        content.innerHTML = "";

        const about = document.createElement("div");
        about.classList.add("about");

        content.appendChild(about);

        addPhoto(about);
        addStory(about);
        addVisit(about);
    }

    return { renderAbout, switchHeader }
})();

export default aboutManager;