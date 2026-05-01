let today = new Date();
let dayIndex = today.getDay();
let weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
let day = weekdays[dayIndex];
let d = today.getDate();
let m = today.toLocaleString("en-US", { month: "short" });
let y = today.getFullYear();
document.getElementById("date").innerHTML = `${day}, ${d} ${m} ${y}`;

function openMenu(){
    document.querySelector(".side-menu").classList.add("active");
}
function closeMenu(){
    document.querySelector(".side-menu").classList.remove("active");
   
}
// function window_open(){
// window.open("file:///C:/Users/sanju/OneDrive/backup%20folder/secure%20docs%20and%20emi%20management/new%20page/login/login.html");
// }
const logoutBtn = document.getElementById("logout-btn");
logoutBtn.addEventListener("click", () => {
localStorage.removeItem("token"); 
alert("Logged out successfully");
window.location.href = "login/login.html";
});

// Theme toggle
let dark_btn = document.querySelector(".dark-btn");
let body = document.body;
let savedTheme = localStorage.getItem("theme");

// Apply saved theme safely
if (savedTheme) {
  body.className = savedTheme; 
  dark_btn.innerHTML = savedTheme === "dark-mode" 
    ? '<i class="fas fa-moon"></i> Dark-mode' 
    : '<i class="fas fa-sun"></i> Light-mode';
}

// Toggle theme
dark_btn.addEventListener("click", () => {
  if (body.classList.contains("dark-mode")) {
    body.className = "light-mode";
    dark_btn.innerHTML = '<i class="fas fa-sun"></i> Light-mode';
    localStorage.setItem("theme", "light-mode");
  } else {
    body.className = "dark-mode";
    dark_btn.innerHTML = '<i class="fas fa-moon"></i> Dark-mode';
    localStorage.setItem("theme", "dark-mode");
  }
});

//username
const name = localStorage.getItem("username");
let profile_btn= document.querySelector(".profile");
if (name && name.length > 0) {
  const firstLetter = name.charAt(0).toUpperCase();
 profile_btn.innerText = firstLetter;
}
//profile
let profile_card= document.querySelector(".profile-card");
profile_btn.addEventListener("click",function(){
profile_card.style.display="block";
});
document.addEventListener("click", function(event) {
  if (!profile_card.contains(event.target) && !profile_btn.contains(event.target)) {
    profile_card.style.display = "none";
  }
});
//m-date
const email = localStorage.getItem("email");
if (email) {
  const key = email + "_memberSince";

  if (!localStorage.getItem(key)) {
    localStorage.setItem(key, new Date().toISOString());
  }
}
let username = localStorage.getItem("username");
let profileName = document.querySelector(".username");
if (profileName && username) {
    let formattedName = username.charAt(0).toUpperCase() + username.slice(1);
    profileName.innerText = formattedName;
}
//layout
function loadPage(page){
  fetch(page)
    .then(res => res.text())
    .then(data => {
      document.getElementById("content").innerHTML = data;
    });
}
let links = document.querySelectorAll(".nav-list a");
for (let i = 0; i < links.length; i++) {
  links[i].addEventListener("click", function (e) {
    // e.preventDefault(); 
    for (let j = 0; j < links.length; j++) {
      links[j].classList.remove("active-btn");
    }
    this.classList.add("active-btn");

  });
}

function loadPage(page) {
    fetch(page)
        .then(res => res.text())
        .then(data => {
            let content = document.getElementById("content");
            content.innerHTML = data;

            // EMI
            if (page.includes("emi")) {
                let script = document.createElement("script");
                script.src = "emi/emi.js";

                script.onload = () => {
                    if (typeof initEMI === "function") {
                        initEMI();
                    }
                };

                document.body.appendChild(script);
            }

            // DOCUMENT
            if (page.includes("document")) {
                let script = document.createElement("script");
                script.src = "document/document.js";

                script.onload = () => {
                    if (typeof initDocument === "function") {
                        initDocument();
                    }
                };

                document.body.appendChild(script);
            }

            // EXPENSE
            if (page.includes("expense")) {
                let script = document.createElement("script");
                script.src = "expense-manage/expense.js";

                script.onload = () => {
                    if (typeof initExpense === "function") {
                        initExpense();
                    }
                };

                document.body.appendChild(script);
            }
        });
}