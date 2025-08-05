import "./common.css";
import * as homePage from "./home";
import * as menuPage from "./menu";
import * as contactPage from "./contact";

const contentRoot = document.querySelector("div#content");
homePage.addTo(contentRoot);

const homeBtn = document.querySelector(".home-btn");
const menuBtn = document.querySelector(".menu-btn");
const contactBtn = document.querySelector(".contact-btn");

homeBtn.addEventListener("click", () =>
{
    clearContent();
    homePage.addTo(contentRoot);
});

menuBtn.addEventListener("click", () =>
{
    clearContent();
    menuPage.addTo(contentRoot);
});

contactBtn.addEventListener("click", () =>
{
    clearContent();
    contactPage.addTo(contentRoot);
});

function clearContent()
{
    contentRoot.innerHTML = '';
}