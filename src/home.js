import "./home.css";
import logo from "./logo.jpg";

function addTo(parent)
{
    const welcomeMessage = document.createElement("h2");
    welcomeMessage.textContent = "Welcome!";

    const logoImg = document.createElement("img");
    logoImg.src = logo;

    const hoursTitle = document.createElement('div');
    hoursTitle.textContent = "Opening hours: ";
    hoursTitle.className = "hours-title";

    const hoursList = document.createElement('ul');

    const hoursListItem1 = document.createElement('li');
    const hoursListItem2 = document.createElement('li');

    hoursListItem1.textContent = 'Mon-Fr: 10am-9pm';
    hoursListItem2.textContent = 'Sat-Sun: 11:30am-8pm';

    hoursList.appendChild(hoursListItem1);
    hoursList.appendChild(hoursListItem2);

    const promoText = document.createElement('div');
    promoText.textContent = "We have lots of cats and nice food!";
    promoText.className = "promo-text";

    parent.appendChild(welcomeMessage);
    parent.appendChild(logoImg);
    parent.appendChild(hoursTitle);
    parent.appendChild(hoursList);
    parent.appendChild(promoText);
}

export {addTo};

// <h2>Welcome!</h2>
//         <img src="./logo.jpg">
//         <div class="hours-title">Opening Hours:</div>
//         <ul>
//             <li>Mon-Fr: 10am-9pm</li>
//             <li>Sat-Sun: 11:30am-8pm</li>
//         </ul>
//         <div class="promo-text">We have lots of cats and nice food!</div>