

let phone = document.querySelector("#phone")
let pass = document.querySelector("#pass")
let reg = document.querySelector("#reg")

  // <input type="text" placeholder="phone" id="phone">
  // <input type="password" name="" id="pass" >
  // <button id="reg">Register</button>


  reg.addEventListener("click", ()=>{
     fetch("https://rentcar.stepprojects.ge/api/Users/register", {
         method : "POST", 
         headers : {
          'Content-Type' : "application/json"
         },

         body : JSON.stringify({
            phoneNumber : phone.value,
            password : pass.value
         })
     })
     .then(resp => resp.json())
     .then(data => window.location.href = "./login.html" )
  })