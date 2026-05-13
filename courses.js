

const themeToggle =document.getElementById("theme-toggle");
if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark-mode");
    themeToggle.innerHTML = "☀️";
}
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    if(document.body.classList.contains("dark-mode")){
        localStorage.setItem("theme","dark");
        themeToggle.innerHTML = "☀️";
    }

    else{

        localStorage.setItem("theme","light");
        themeToggle.innerHTML = "🌙";
    }

});

const searchInput =document.getElementById("search-input");
const searchBtn =document.getElementById("search-btn");

searchBtn.addEventListener("click", () => {

    const searchValue =searchInput.value.toLowerCase();

    if(
        searchValue === "html" ||

        searchValue === "css" ||

        searchValue === "html css"
    ){

        window.location.href ="html&css.html";
    }

    else if(
        searchValue === "javascript" ||

        searchValue === "js"
    ){
        window.location.href ="js.html";
    }

    else if(
        searchValue === "python"
    ){

        window.location.href ="python.html";
    }

    else if(
        searchValue === "java"
    ){

        window.location.href ="java.html";
    }


    else if(
        searchValue === "c++"
    ){

        window.location.href ="c++.html";
    }

    else if(
        searchValue === "ai" ||

        searchValue ==="artificial intelligence"
    ){

        window.location.href = "ai.html";
    }

    else if(
        searchValue === "ml" ||

        searchValue === "machine learning"
    ){

        window.location.href ="ml.html";
    }

    else if(
        searchValue === "cyber" ||

        searchValue ==="cyber security"
    ){

        window.location.href ="cyber.html";
    }

    else{

        alert(
            "Course Not Found ❌"
        );
    }

});
