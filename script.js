const storyContainer = document.querySelector(".story-container");
const scaryStoryBtn = document.querySelector("#scary-btn");
const funnyStoryBtn = document.querySelector("#funny-btn");
const adventureStoryBtn = document.querySelector("#adventure-btn");
const resultParagraph = document.querySelector("#result");

const storyObj = {
    scary: {
        story:
            "In the dark woods, a group of friends stumbled upon an old, abandoned cabin. They enter the cabin and awaken something malevolent that had been dormant for centuries.",
        borderColor: "#ee4b2b",
        bgColor: "#2b0f0f",
    },

    funny: {
        story:
            "During a camping trip, Mark decided to show off his culinary skills by cooking dinner over an open fire. However, his attempt caused him to burn the dinner as well as his eyebrows off.",
        borderColor: "#f1be32",
        bgColor: "#4a3f00",
    },

    adventure: {
        story:
            "Lost in the heart of the Amazon rain forest, Sarah and Jake stumbled upon an ancient temple. They braved deadly traps and encountered strange wildlife, all while deciphering cryptic clues left behind by a mysterious civilization.",
        borderColor: "#4a7cff",
        bgColor: "#0f1f3d",
    },
};

function displayStory(genre) {
    if (storyObj[genre]) {
        resultParagraph.textContent = storyObj[genre].story;

        storyContainer.style.border = `4px solid ${storyObj[genre].borderColor}`;

        document.body.style.background = storyObj[genre].bgColor;
    }
}

scaryStoryBtn.addEventListener("click", function () {
    displayStory("scary");
});

funnyStoryBtn.addEventListener("click", function () {
    displayStory("funny");
});

adventureStoryBtn.addEventListener("click", function () {
    displayStory("adventure");
});