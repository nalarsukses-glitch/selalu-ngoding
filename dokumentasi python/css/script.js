/* ==================================================
   DOKUMENTASI PYTHON - SCRIPT.JS
   ================================================== */

// ===============================
// ACTIVE MENU OTOMATIS
// ===============================
document.addEventListener("DOMContentLoaded", () => {

    const currentPage = window.location.pathname.split("/").pop();

    const links = document.querySelectorAll("aside a");

    links.forEach(link => {

        const href = link.getAttribute("href");

        if (href === currentPage) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }

    });

});


// ===============================
// ANIMASI FADE IN
// ===============================
document.addEventListener("DOMContentLoaded", () => {

    const article = document.querySelector("article");

    if (article) {
        article.style.opacity = "0";
        article.style.transform = "translateY(20px)";

        setTimeout(() => {
            article.style.transition = "all .6s ease";
            article.style.opacity = "1";
            article.style.transform = "translateY(0)";
        }, 100);
    }

});


// ===============================
// TOMBOL BACK TO TOP
// ===============================

const backToTop = document.createElement("button");

backToTop.innerHTML = "↑";
backToTop.id = "backToTop";

document.body.appendChild(backToTop);

backToTop.style.position = "fixed";
backToTop.style.bottom = "20px";
backToTop.style.right = "20px";
backToTop.style.width = "45px";
backToTop.style.height = "45px";
backToTop.style.border = "none";
backToTop.style.borderRadius = "50%";
backToTop.style.cursor = "pointer";
backToTop.style.display = "none";
backToTop.style.zIndex = "999";
backToTop.style.fontSize = "20px";
backToTop.style.fontWeight = "bold";

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }

});

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ===============================
// COPY CODE BLOCK
// ===============================

document.querySelectorAll("pre").forEach(pre => {

    const button = document.createElement("button");

    button.textContent = "Copy";

    button.style.float = "right";
    button.style.marginBottom = "10px";

    pre.parentNode.insertBefore(button, pre);

    button.addEventListener("click", () => {

        navigator.clipboard.writeText(pre.innerText);

        button.textContent = "Copied ✓";

        setTimeout(() => {
            button.textContent = "Copy";
        }, 2000);

    });

});

// ======================
// SEARCH SIDEBAR
// ======================

const searchInput = document.getElementById("searchInput");

if(searchInput){

    searchInput.addEventListener("keyup", function(){

        const keyword = this.value.toLowerCase();

        const menuItems = document.querySelectorAll("aside li");

        menuItems.forEach(item => {

            const text = item.textContent.toLowerCase();

            if(text.includes(keyword)){
                item.style.display = "";
            }else{
                item.style.display = "none";
            }

        });

    });

}

// ==========================
// LOAD SIDEBAR
// ==========================

fetch("components/sidebar.html")
.then(response => response.text())
.then(data => {

    document.getElementById("sidebar-container")
        .innerHTML = data;

});


// ==========================
// LOAD FOOTER
// ==========================

fetch("components/footer.html")
.then(response => response.text())
.then(data => {

    document.getElementById("footer-container")
        .innerHTML = data;

});

document.addEventListener("DOMContentLoaded", () => {

    setTimeout(() => {

        const currentPage =
            window.location.pathname.split("/").pop();

        const links =
            document.querySelectorAll("aside a");

        links.forEach(link => {

            const href =
                link.getAttribute("href");

            if (href === currentPage) {

                link.classList.add("active");

            }

        });

    }, 300);

});

