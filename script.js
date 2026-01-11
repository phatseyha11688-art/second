const wrapper = document.querySelector(".wrapper");
const question = document.querySelector(".question");
const gif = document.querySelector(".gif");
const yesBtn = document.querySelector(".yes-btn");
const noBtn = document.querySelector(".no-btn");

yesBtn.addEventListener("click", () => {
  question.innerHTML = "😂😂😂";
  gif.src =
    "https://i.pinimg.com/originals/86/f8/f5/86f8f565b386c7c903b92864f6409609.gif";
});

// Function to move the button
function moveButton() {
  const noBtnRect = noBtn.getBoundingClientRect();

  // Subtract a small buffer (20px) so it doesn't touch the very edge
  const maxX = window.innerWidth - noBtnRect.width - 20;
  const maxY = window.innerHeight - noBtnRect.height - 20;

  // Ensure values aren't negative
  const randomX = Math.max(0, Math.floor(Math.random() * maxX));
  const randomY = Math.max(0, Math.floor(Math.random() * maxY));

  noBtn.style.left = randomX + "px";
  noBtn.style.top = randomY + "px";
}

// Event for Desktop
noBtn.addEventListener("mouseover", moveButton);

// Event for Mobile (Triggers as soon as they touch it)
noBtn.addEventListener("touchstart", (e) => {
  e.preventDefault(); // Prevents the actual "click" from happening
  moveButton();
});
