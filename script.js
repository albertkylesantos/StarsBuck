
const feedbackForm = document.getElementById("feedbackForm");
const feedbackList = document.getElementById("feedbackList");

feedbackForm.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("fbName").value;
  const msg = document.getElementById("fbMessage").value;

  const feedbackItem = document.createElement("div");
  feedbackItem.classList.add("feedback-item");
  feedbackItem.innerHTML = `<strong>${name}</strong><br>${msg}`;

  feedbackList.appendChild(feedbackItem);

  feedbackForm.reset();
});