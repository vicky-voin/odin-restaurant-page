import "./menu.css";

function addTo(parent)
{
    const welcomeMessage = document.createElement("h2");
    welcomeMessage.textContent = "Menu";

    const entreesStrings = [
        "Cat Soup - 12$",
        "Cat Pasta - 16$",
        "Cat Pizza - 18$"
    ];

    const entreesList = createNewMenuSection("Entrees", entreesStrings);

    const drinksStrings = [
        "Cat Coffee - 7$",
        "Cat Tea - 3$",
        "Cat Soda - 4$"
    ];

    const drinksList = createNewMenuSection("Drinks", drinksStrings);
    
    const promoText = document.createElement('div');
    promoText.textContent = "We have lots of cats and nice food!";
    promoText.className = "promo-text";

    parent.appendChild(welcomeMessage);
    parent.appendChild(entreesList);
    parent.appendChild(drinksList);
    parent.appendChild(promoText);
}

function createNewMenuSection(title, entriesList)
{
    const listNode = document.createElement('ul');
    const titleNode = document.createElement('div');

    titleNode.textContent = title;
    titleNode.className = "menu-section-title";
    titleNode.appendChild(listNode);

    for(let i = 0; i < entriesList.length; i++)
    {
        const newItem = document.createElement('li');
        newItem.textContent = entriesList[i];
        listNode.appendChild(newItem);
    }

    return titleNode;
}

export {addTo};