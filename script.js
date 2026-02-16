const images = document.querySelectorAll(".image-box img");

images.forEach((img) => {

    img.addEventListener("mouseenter", () => {
        img.style.transform = "scale(1.1)";
        img.style.filter = "brightness(80%)";
    });

    img.addEventListener("mouseleave", () => {
        img.style.transform = "scale(1)";
        img.style.filter = "brightness(100%)";
    });

}); 
const imageBoxes = document.querySelectorAll(".image-box");

const links = [
    "https://www.formula1.com/",
    "https://www.mercedesamgf1.com/",
    "https://www.chess.com/",
    "https://dragonball.fandom.com/wiki/Goku",
    "https://myanimelist.net/anime/1535/Death_Note",
    "https://unsplash.com/",
    "https://www.pinterest.com/",
    "https://www.behance.net/"
];
imageBoxes.forEach((box, index) => {

    box.addEventListener("click", function () {

        if (links[index]) {
            window.open(links[index], "_blank");
        }

    });

});
