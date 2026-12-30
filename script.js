const openButton = document.getElementById("openInvitation");
const envelopeScreen = document.querySelector(".envelope-screen");
const music = document.getElementById("weddingMusic");

openButton.addEventListener("click", async () => {

    // Open the invitation
    envelopeScreen.classList.add("opened");

    // Start wedding music
    try {
        await music.play();
    } catch (error) {
        console.log("Music could not start:", error);
    }

});
