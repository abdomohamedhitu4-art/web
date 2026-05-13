const menuToggle = document.getElementById("menu-toggle");

const navLinks = document.getElementById("nav-links");

if(menuToggle){

    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("active");

    });

}

// Buttons

const startBtn = document.getElementById("start-btn");

const exploreBtn = document.getElementById("explore-btn");

const coursesSection = document.getElementById("courses");

if(startBtn){

    startBtn.onclick = function(){

        coursesSection.scrollIntoView({
            behavior: "smooth"
        });

    }

}

exploreBtn.onclick = function(){

    coursesSection.scrollIntoView({
        behavior: "smooth"
    });

}
// Login Validation

const loginButton = document.getElementById("login-button");

if(loginButton){

    loginButton.addEventListener("click", () => {

        const email = document.getElementById("email").value;

        const password = document.getElementById("password").value;

        const message = document.getElementById("message");

        if(email === "" || password === ""){

            message.innerHTML = "Please fill all fields";

            message.style.color = "red";

        }

        else{

            message.innerHTML = "Login Successful";

            message.style.color = "lightgreen";

        }

    });

}

const signupButton = document.getElementById("signup-button");

if(signupButton){

    signupButton.addEventListener("click", () => {

        const email = document.getElementById("email").value;

        const password = document.getElementById("password").value;

        const message = document.getElementById("message");

        if(email === "" || password === ""){

            message.innerHTML = "Please fill all fields";

            message.style.color = "red";

        }

        else{

            message.innerHTML = "Signup Successful";

            message.style.color = "lightgreen";

        }

    });

}







// Filter Courses

const filterButtons =
document.querySelectorAll(".filter-btn");

const courseCards =
document.querySelectorAll(".course-item");

filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        // Active Button

        filterButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const filter =
        button.getAttribute("data-filter");

        // Filter Courses

        courseCards.forEach((card) => {

            if(

                filter === "all" ||

                card.getAttribute("data-category")
                === filter

            ){

                card.style.display = "block";
            }

            else{

                card.style.display = "none";
            }

        });

    });

});

// Theme Toggle

const themeToggle =
document.getElementById("theme-toggle");

// Load Saved Theme

if(localStorage.getItem("theme") === "dark"){

    document.body.classList.add("dark-mode");

    themeToggle.innerHTML = "☀️";
}

// Toggle Theme

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    // Save Theme

    if(document.body.classList.contains("dark-mode")){

        localStorage.setItem("theme","dark");

        themeToggle.innerHTML = "☀️";
    }

    else{

        localStorage.setItem("theme","light");

        themeToggle.innerHTML = "🌙";
    }

});



// =========================
// SEARCH SYSTEM
// =========================

const searchInput =
document.getElementById("search-input");

const searchBtn =
document.getElementById("search-btn");

// SEARCH BUTTON

searchBtn.addEventListener("click", () => {

    const searchValue =
    searchInput.value.toLowerCase();

    // HTML & CSS

    if(
        searchValue === "html" ||

        searchValue === "css" ||

        searchValue === "html css"
    ){

        window.location.href =
        "html&css.html";
    }

    // JAVASCRIPT

    else if(
        searchValue === "javascript" ||

        searchValue === "js"
    ){

        window.location.href =
        "js.html";
    }

    // PYTHON

    else if(
        searchValue === "python"
    ){

        window.location.href =
        "python.html";
    }

    // JAVA

    else if(
        searchValue === "java"
    ){

        window.location.href =
        "java.html";
    }

    // C++

    else if(
        searchValue === "c++"
    ){

        window.location.href =
        "c++.html";
    }

    // AI

    else if(
        searchValue === "ai" ||

        searchValue ===
        "artificial intelligence"
    ){

        window.location.href =
        "ai.html";
    }

    // MACHINE LEARNING

    else if(
        searchValue === "ml" ||

        searchValue ===
        "machine learning"
    ){

        window.location.href =
        "ml.html";
    }

    // CYBER SECURITY

    else if(
        searchValue === "cyber" ||

        searchValue ===
        "cyber security"
    ){

        window.location.href =
        "cyber.html";
    }

    // NOT FOUND

    else{

        alert(
            "Course Not Found ❌"
        );
    }

});