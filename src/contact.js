import "./contact.css";

function addTo(parent)
{
    const welcomeMessage = document.createElement("h2");
    welcomeMessage.textContent = "Contacts";

    const contactsList = document.createElement('ul');

    const contactsListItem1 = document.createElement('li');
    const contactsListItem2 = document.createElement('li');

    contactsListItem1.textContent = 'Email: realemail@email.com';
    contactsListItem2.textContent = 'Phone: 111111111';

    contactsList.appendChild(contactsListItem1);
    contactsList.appendChild(contactsListItem2);

    const promoText = document.createElement('div');
    promoText.textContent = "We have lots of cats and nice food!";
    promoText.className = "promo-text";

    parent.appendChild(welcomeMessage);
    parent.appendChild(contactsList);
    parent.appendChild(promoText);
}

export {addTo};