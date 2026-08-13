const menuManager = (() => {
    function createSection(title, info) {
        const section = document.createElement("div");
        section.classList.add(title.toLowerCase(), "section");

        const sectionTitle = document.createElement("h3");
        sectionTitle.classList.add("section-title");
        sectionTitle.textContent = title;

        if (info) {
            const sectionInfo = document.createElement("p");
            sectionInfo.classList.add("info");
            sectionInfo.textContent = info;
            section.append(sectionTitle, sectionInfo);
        } else {
            section.append(sectionTitle);
        }

        return section;
    }

    function createItem(name, price) {
        const itemContainer = document.createElement("div");
        itemContainer.classList.add("item");

        const itemDisplay = document.createElement("p");
        itemDisplay.classList.add("item-name");
        itemDisplay.textContent = name;

        const priceDisplay = document.createElement("p");
        priceDisplay.classList.add("item-price");
        priceDisplay.textContent = "$" + price;

        itemContainer.append(itemDisplay, priceDisplay);

        return itemContainer;
    }

    function addStarters(container) {
        const starters = createSection("Starters");

        const soups = document.createElement("div");
        soups.classList.add("soups");

        const subtitle1 = document.createElement("p");
        subtitle1.classList.add("section-subtitle");
        subtitle1.textContent = "Soups & Salads";

        const item1 = createItem("French Onion Soup", 12);
        const item2 = createItem("Lobster Bisque", 15);
        const item3 = createItem("Caesar Salad", 13);
        const item4 = createItem("House Salad", 11);

        const seafood = document.createElement("div");
        seafood.classList.add("seafood");

        const subtitle2 = document.createElement("p");
        subtitle2.classList.add("section-subtitle");
        subtitle2.textContent = "Seafood";

        const item5 = createItem("Jumbo Shrimp Cocktail", 19);
        const item6 = createItem("Crispy Calamari", 17);
        const item7 = createItem("Crab Cakes", 22);
        const item8 = createItem("Truffle Fries", 14);

        soups.append(subtitle1, item1, item2, item3, item4);
        seafood.append(subtitle2, item5, item6, item7, item8);

        starters.append(soups, seafood);

        container.appendChild(starters);
    }

    function addSteaks(container) {
        const steaks = createSection("Steaks", "Hand-cut USDA Prime beef, grilled to your preferred temperature.");

        const item1 = createItem("Filet Mignon (8 oz)", 54);
        const item2 = createItem("New York Strip (14 oz)", 49);
        const item3 = createItem("Bone-In Ribeye (22 oz)", 61);
        const item4 = createItem("Porterhouse (28 oz)", 74);
        const item5 = createItem("Tomahawk Steak (For Two)", 135);

        steaks.append(item1, item2, item3, item4, item5);

        container.appendChild(steaks);
    }

    function addSeafood(container) {
        const seafood = createSection("Seafood", "Fresh seafood prepared with premium ingredients.");

        const item1 = createItem("Grilled Atlantic Salmon", 34);
        const item2 = createItem("Lobster Tail", 49);
        const item3 = createItem("Pan-Seared Scallops", 39);
        const item4 = createItem("Garlic Butter Shrimp", 31);

        seafood.append(item1, item2, item3, item4);

        container.appendChild(seafood);
    }

    function addSides(container) {
        const sides = createSection("Sides");

        const item1 = createItem("Creamed Spinach", 12);
        const item2 = createItem("Garlic Mashed Potatoes", 11);
        const item3 = createItem("Truffle Mac & Cheese", 15);
        const item4 = createItem("Grilled Asparagus", 13);
        const item5 = createItem("Parmesan Fries", 10);

        sides.append(item1, item2, item3, item4, item5);

        container.appendChild(sides);
    }

    function addDesserts(container) {
        const desserts = createSection("Desserts", "Made fresh daily by our pastry chef.");

        const item1 = createItem("New York Cheesecake", 12);
        const item2 = createItem("Chocolate Lava Cake", 14);
        const item3 = createItem("Creamed Spinach", 12);

        desserts.append(item1, item2, item3);

        container.appendChild(desserts);
    }

    function addDrinks(container) {
        const drinks = createSection("Drinks");

        const subtitle1 = document.createElement("p");
        subtitle1.classList.add("section-subtitle");
        subtitle1.textContent = "Signature Cocktails";

        const item1 = createItem("Old Fashioned", 17);

        const subtitle2 = document.createElement("p");
        subtitle2.classList.add("section-subtitle");
        subtitle2.textContent = "Wine";

        const item2 = createItem("Cabernet Sauvignon (Glass)", 16);

        const subtitle3 = document.createElement("p");
        subtitle3.classList.add("section-subtitle");
        subtitle3.textContent = "Beer";

        const item3 = createItem("Stella Artois", 9);

        const subtitle4 = document.createElement("p");
        subtitle4.classList.add("section-subtitle");
        subtitle4.textContent = "Non-Alcoholic";

        const item4 = createItem("Sparkling Water", 6);
        const item5 = createItem("Espresso", 5);

        drinks.append(subtitle1, item1, subtitle2, item2, subtitle3, item3, subtitle4, item4, item5);

        container.appendChild(drinks);
    }

    function switchHeader() {
        const headerBtns = document.querySelectorAll(".tabs");
        const menuBtn = document.getElementById("menu");

        headerBtns.forEach(btn => {
            btn.classList.remove("active");
        });

        menuBtn.classList.add("active");
    }

    function renderMenu() {
        const content = document.querySelector("#content");
        content.innerHTML = "";

        const menu = document.createElement("div");
        menu.classList.add("menu");

        const title = document.createElement("h2");
        title.classList.add("menu-title");
        title.textContent = "Menu";

        content.append(title, menu);

        addStarters(menu);
        addSteaks(menu);
        addSeafood(menu);
        addSides(menu);
        addDesserts(menu);
        addDrinks(menu);
    }

    return { renderMenu, switchHeader }
})();

export default menuManager;