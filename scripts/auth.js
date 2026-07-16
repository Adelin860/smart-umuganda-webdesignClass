const login = document.getElementById("loginForm");
const register = document.getElementById("registerForm");

const tabs = document.querySelectorAll(".tab-btn");

function showForm(type){

    tabs.forEach(btn=>btn.classList.remove("active"));

    if(type==="login"){

        login.classList.remove("hidden");
        register.classList.add("hidden");

        tabs[0].classList.add("active");

    }else{

        register.classList.remove("hidden");
        login.classList.add("hidden");

        tabs[1].classList.add("active");

    }

}