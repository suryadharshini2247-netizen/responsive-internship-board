
const internshipList = document.getElementById("internship-list");
const searchInput = document.getElementById("search-input");
const domainFilter = document.getElementById("domain-filter");
const filterForm = document.getElementById("filter-form");
const clearBtn = document.getElementById("clear-btn");
const emptyMessage = document.getElementById("empty-message");
const errorMessage = document.getElementById("error-message");
const resultCount = document.getElementById("result-count");

let internships = [];

async function loadInternships() {
    try {
        const response = await fetch("internships.json");

        if (!response.ok) {
            throw new Error("Unable to load data");
        }

        const data = await response.json();

        if (!Array.isArray(data.internships)) {
            throw new Error("Invalid internship data");
        }

        internships = data.internships;

        errorMessage.hidden = true;
        displayInternships(internships);

    } catch (error) {
        internshipList.innerHTML = "";
        resultCount.textContent = "";
        emptyMessage.hidden = true;
        errorMessage.hidden = false;
    }
}

function displayInternships(data) {
    internshipList.innerHTML = "";

    emptyMessage.hidden = data.length !== 0;
    errorMessage.hidden = true;

    resultCount.textContent =
        `${data.length} internship(s) found`;

    data.forEach(internship => {
        const card = document.createElement("article");
        card.className = "internship-card";

        const title = document.createElement("h3");
        title.textContent = internship.title;

        const location = document.createElement("p");
        location.textContent = `Location: ${internship.location}`;

        const mode = document.createElement("p");
        mode.textContent = `Mode: ${internship.mode}`;

        const skills = document.createElement("p");
        skills.textContent =
            `Skills: ${internship.skills.join(", ")}`;

        const openings = document.createElement("p");
        openings.textContent =
            `Openings: ${internship.openings}`;

        const domain = document.createElement("span");
        domain.className = "domain";
        domain.textContent = internship.domain;

        card.append(title, location, mode, skills, openings, domain);
        internshipList.appendChild(card);
    });
}

function filterInternships() {
    const searchText = searchInput.value.toLowerCase().trim();
    const selectedDomain = domainFilter.value;

    const filtered = internships.filter(internship => {
        const searchableText = [
            internship.title,
            internship.domain,
            internship.location,
            internship.mode,
            ...internship.skills
        ].join(" ").toLowerCase();

        const matchesSearch = searchableText.includes(searchText);

        const matchesDomain =
            selectedDomain === "all" ||
            internship.domain === selectedDomain;

        return matchesSearch && matchesDomain;
    });

    displayInternships(filtered);
}

searchInput.addEventListener("input", filterInternships);
domainFilter.addEventListener("change", filterInternships);

filterForm.addEventListener("reset", () => {
    setTimeout(filterInternships, 0);
});

loadInternships();
