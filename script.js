const form = document.getElementById("user-form");
const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const nameValue = nameInput.value.trim();
  const ageValue = ageInput.value.trim();

  if (nameValue === "" || ageValue === "") {
    alert("Please enter valid details.");
    return;
  }

  const checkAge = new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Number(ageValue) > 18) {
        resolve(`Welcome, ${nameValue}. You can vote.`);
      } else {
        reject(`Oh sorry ${nameValue}. You aren't old enough.`);
      }
    }, 4000);
  });

  checkAge
    .then((message) => {
      alert(message);
    })
    .catch((error) => {
      alert(error);
    });
});