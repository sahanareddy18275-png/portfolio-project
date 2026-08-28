// ===============================
// PORTFOLIO JAVASCRIPT
// ===============================

console.log("JavaScript is connected!");

// Current year
const footerYear = document.querySelector(".footer-year");

if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
}


// ===============================
// GREETING
// ===============================

function getGreeting() {
    const hour = new Date().getHours();

    if (hour < 12) {
        return "Good Morning";
    }

    if (hour < 17) {
        return "Good Afternoon";
    }

    return "Good Evening";
}

const heroTitle = document.querySelector(".hero-section h1");

if (heroTitle) {
    heroTitle.innerHTML =
        `${getGreeting()}, I'm <span class="highlight">Sahana Sathish</span>`;
}


// ===============================
// MOBILE MENU
// ===============================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            navLinks.classList.contains("open")
        );

    });

}


// ===============================
// NAVBAR SCROLL EFFECT
// ===============================

const header = document.querySelector(".site-header");

window.addEventListener("scroll", () => {

    if (!header) return;

    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

});


// ===============================
// ACTIVE NAVIGATION
// ===============================

const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        if (window.scrollY >= section.offsetTop - 120) {
            current = section.getAttribute("id");
        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }

    });

});


// ===============================
// PROJECTS
// ===============================

const projects = [

    {
        id: 1,
        name: "portfolio",
        category: "web",
        tech: ["HTML", "CSS", "JavaScript"],
        image: "project2.jpg",
        link: "index.html"
    },
 
    {
        id: 2,
        name: "Simple Calculator",
        category: "web",
        tech: ["HTML", "CSS", "JavaScript"],
        image: "project3.jpg",
        link: "calculator.html"
    },

];


// ===============================
// DISPLAY PROJECTS
// ===============================

function renderProjects(filter = "all") {

    const grid = document.querySelector(".projects-grid");

    if (!grid) return;

    const filteredProjects =
        filter === "all"
            ? projects
            : projects.filter(project => project.category === filter);


    grid.innerHTML = filteredProjects.map(project => `

        <article class="project-card">

            <img
                src="${project.image}"
                alt="${project.name}"
            >

            <div class="project-card-body">

                <h3>${project.name}</h3>

                <p>
                    A simple project created to demonstrate
                    practical web development skills.
                </p>

                <div class="project-tags">

                    ${project.tech.map(technology => `
                        <span class="tag">${technology}</span>
                    `).join("")}

                </div>

                <div style="
                    display:flex;
                    gap:10px;
                    margin-top:20px;
                    flex-wrap:wrap;
                ">

                    <a
                        href="${project.link}"
                        class="btn btn-primary"
                    >
                        View Project
                    </a>

                </div>

            </div>

        </article>

    `).join("");

}


// Initial project display
renderProjects();


// ===============================
// CONTACT FORM
// ===============================

const form = document.querySelector("#contact-form");

if (form) {

    function showError(input, message) {

        const group = input.closest(".form-group");

        if (!group) return;

        const existing = group.querySelector(".error-msg");

        if (!existing) {

            const errorElement = document.createElement("span");

            errorElement.className = "error-msg";

            errorElement.textContent = message;

            group.appendChild(errorElement);

        }

        input.classList.add("error");

    }


    function clearErrors() {

        document
            .querySelectorAll(".error-msg")
            .forEach(element => element.remove());

        document
            .querySelectorAll(".error")
            .forEach(element => element.classList.remove("error"));

    }


    form.addEventListener("submit", async (event) => {

        event.preventDefault();

        clearErrors();

        const name = document.querySelector("#name");
        const email = document.querySelector("#email");
        const message = document.querySelector("#message");

        let valid = true;


        if (!name.value.trim()) {

            showError(
                name,
                "Name is required!"
            );

            valid = false;

        }


        if (!email.value.includes("@")) {

            showError(
                email,
                "Enter a valid email!"
            );

            valid = false;

        }


        if (message.value.trim().length < 10) {

            showError(
                message,
                "Message must be at least 10 characters!"
            );

            valid = false;

        }


        if (valid) {

            const button =
                form.querySelector('button[type="submit"]');

            button.textContent = "Sending...";

            button.disabled = true;


            await new Promise(
                resolve => setTimeout(resolve, 1500)
            );


            button.textContent = "Message Sent!";

            form.reset();


            setTimeout(() => {

                button.textContent = "Send Message";

                button.disabled = false;

            }, 2000);

        }

    });

}


// ===============================
// DARK MODE
// ===============================

const themeButton =
    document.querySelector(".theme-toggle");


if (themeButton) {

    const savedTheme =
        localStorage.getItem("theme") || "light";

    document.body.dataset.theme = savedTheme;


    themeButton.textContent =
        savedTheme === "dark" ? "☀️" : "🌙";


    themeButton.addEventListener("click", () => {

        const newTheme =
            document.body.dataset.theme === "light"
                ? "dark"
                : "light";


        document.body.dataset.theme = newTheme;

        localStorage.setItem(
            "theme",
            newTheme
        );


        themeButton.textContent =
            newTheme === "dark" ? "☀️" : "🌙";

    });

}