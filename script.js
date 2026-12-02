
// ============================================
// === EDIT ONLY INSIDE THE QUOTES "" BELOW ===
// ============================================

const MY_NAME = "lakshmishree";

const MY_BRANCH = "1st Year Engineering Student";

const MY_BIO = "Curious builder exploring web development, AI, and creative tech.";

const THEME_COLOR = "#14b8a6";

const BACKGROUND_COLOR = "#090d16";

const CARD_COLOR = "#111827";

const GITHUB_URL = "https://github.com/yourusername";

const LINKEDIN_URL = "https://www.linkedin.com/in/yourusername";

const SKILLS = [
    "HTML5",
    "CSS3",
    "JavaScript",
    "Git & GitHub",
    "VS Code",
    "REST APIs"
];

const HOBBIES = [
    "drawing",
    "ludo",
    "🎨 Poster Design",
    "🤖 Robotics & Tinkering",
    "🎵 Music"
];

const PROJECTS = [
    "Weather JSON Explorer | Fetched live weather data using JavaScript",
    "AI Study Buddy | Interactive prompt assistant powered by Groq API",
    "Personal Portfolio | Vibe-coded site hosted on GitHub Pages"
];


// ============================================
// DO NOT EDIT BELOW THIS LINE
// ============================================


// Apply colors throughout the website

document.documentElement.style.setProperty(
    "--theme-color",
    THEME_COLOR
);

document.documentElement.style.setProperty(
    "--background-color",
    BACKGROUND_COLOR
);

document.documentElement.style.setProperty(
    "--card-color",
    CARD_COLOR
);


// Display personal information

document.getElementById("name").textContent = MY_NAME;

document.getElementById("branch").textContent = MY_BRANCH;

document.getElementById("bio").textContent = MY_BIO;

document.getElementById("footer-name").textContent = MY_NAME;


// Add social media links

document.getElementById("github-link").href = GITHUB_URL;

document.getElementById("linkedin-link").href = LINKEDIN_URL;


// ============================================
// DISPLAY SKILLS
// ============================================

const skillsList = document.getElementById("skills-list");

SKILLS.forEach(function(skill) {

    const card = document.createElement("div");

    card.className = "skill-card";

    card.textContent = skill;

    skillsList.appendChild(card);

});


// ============================================
// DISPLAY PROJECTS
// ============================================

const projectsList = document.getElementById("projects-list");

PROJECTS.forEach(function(project, index) {

    // Split title and description using |

    const parts = project.split("|");

    const title = parts[0].trim();

    const description = parts.slice(1).join("|").trim();

    const card = document.createElement("div");

    card.className = "project-card";

    const number = document.createElement("span");

    number.className = "project-number";

    number.textContent = "PROJECT 0" + (index + 1);

    const heading = document.createElement("h3");

    heading.textContent = title;

    const paragraph = document.createElement("p");

    paragraph.textContent = description;

    card.appendChild(number);

    card.appendChild(heading);

    card.appendChild(paragraph);

    projectsList.appendChild(card);

});


// ============================================
// DISPLAY HOBBIES
// ============================================

const hobbiesList = document.getElementById("hobbies-list");

function addHobbyCard(hobby) {

    const card = document.createElement("div");

    card.className = "hobby-card";

    const heading = document.createElement("h3");

    heading.textContent = hobby;

    card.appendChild(heading);

    hobbiesList.appendChild(card);

}


// Display default hobbies

HOBBIES.forEach(function(hobby) {

    addHobbyCard(hobby);

});


// ============================================
// ADD NEW HOBBY
// ============================================

const hobbyInput = document.getElementById("hobby-input");

const addHobbyButton = document.getElementById("add-hobby-btn");

const hobbyMessage = document.getElementById("hobby-message");


function addNewHobby() {

    const newHobby = hobbyInput.value.trim();

    if (newHobby === "") {

        hobbyMessage.textContent = "Please enter a hobby first!";

        return;

    }

    // Add the new hobby card

    addHobbyCard(newHobby);

    // Clear the input box

    hobbyInput.value = "";

    // Show success message

    hobbyMessage.textContent = "New hobby added successfully!";

}


// Button click event

addHobbyButton.addEventListener("click", addNewHobby);


// Press Enter to add a hobby

hobbyInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        addNewHobby();

    }

});
