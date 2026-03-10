let phone = document.querySelector("#phone");
let pass = document.querySelector("#pass");
let log = document.querySelector("#log");

log.addEventListener("click", () => {
  fetch("https://rentcar.stepprojects.ge/api/Users/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      phoneNumber: phone.value,
      password: pass.value,
    }),
  })
    .then((resp) => resp.json())
    .then((data) => {
      localStorage.setItem("token", data.token);
      window.location.href = "./index.html";
    });
});
