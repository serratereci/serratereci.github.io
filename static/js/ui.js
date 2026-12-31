import { populateEmailLinks, initContactForm } from './services/mailService.js';
import { toggleLanguage } from './language.js';
import { toggleTheme } from './theme.js';

const toggleBtn = document.querySelector(".navbar-togglebutton");
const menu = document.querySelector(".navbar");
const icon = document.querySelector("#toggleIcon");

export async function initUI() {
    setActiveMenuLink();
    setNavbarToggleButtonAction_mobile();
    setTurnOffNavbarOnPartClick_mobile();
    populateEmailLinks();
    initContactForm();
    checkInputFields();
    setOnClickFunctions();
}

function setActiveMenuLink() {
    const sections = document.querySelectorAll(".sub-content");
    const navLinks = document.querySelectorAll(".menu-link");

    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            const href = link.getAttribute("href");
            navLinks.forEach(l => l.classList.remove("active"));
            navLinks.forEach(l => {
                if (l.getAttribute("href") === href) l.classList.add("active");
            });
        });
    });

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                navLinks.forEach(l => l.classList.remove("active"));
                document.querySelector(`.menu-link[href="#${id}"]`)?.classList.add("active");
            }
        });
    }, { threshold: 0.4 });

    sections.forEach(section => observer.observe(section));
}

function setNavbarToggleButtonAction_mobile() {
    toggleBtn.addEventListener("click", () => {
        menu.classList.toggle("open");
        icon.className = menu.classList.contains("open")
            ? "lnr lnr-cross icon-menu"
            : "lnr lnr-menu icon-menu";
    });
}

function setTurnOffNavbarOnPartClick_mobile() {
    document.querySelectorAll(".navbar .menu-link").forEach(link => {
        link.addEventListener("click", () => {
            menu.classList.remove("open");
            icon.className = "lnr lnr-menu icon-menu";
        });
    });
}

function checkInputFields() {
    const fields = document.querySelectorAll(".input-field");
    fields.forEach(field => {
        const toggle = () => {
            const parent = field.closest(".form-part");
            parent?.classList.toggle("input-filled", field.value.trim() !== "");
        };
        toggle();
        field.addEventListener("input", toggle);
        field.addEventListener("blur", toggle);
    });
}

function setOnClickFunctions() {
    document.querySelector(".toggle-setting")?.addEventListener("click", toggleSettingsTab);
    document.querySelector(".theme-setting")?.addEventListener("click", toggleTheme);
    document.querySelector(".language-setting")?.addEventListener("click", toggleLanguage);
}

function toggleSettingsTab() {
    document.querySelector('.settings')?.classList.toggle("open");
}