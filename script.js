/*=========================================
        LA TAVOLA
        SCRIPT.JS
=========================================*/

/*=========================
    SMOOTH SCROLL
=========================*/

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(e){

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            e.preventDefault();

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});

/*=========================
    STICKY HEADER
=========================*/

const header = document.querySelector(".header");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 80){

        header.style.background = "rgba(8,8,8,.95)";

        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.35)";

    }

    else{

        header.style.background = "rgba(10,10,10,.45)";

        header.style.boxShadow = "none";

    }

});

/*=========================
    ACTIVE NAV LINK
=========================*/

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        const top = section.offsetTop - 120;

        const height = section.offsetHeight;

        if(window.scrollY >= top){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){

            link.classList.add("active");

        }

    });

});

/*=========================
    SCROLL REVEAL
=========================*/

const revealItems = document.querySelectorAll(

".about,.menu,.chef,.gallery,.testimonials,.reservation,.contact"

);

function reveal(){

    revealItems.forEach(item=>{

        const top = item.getBoundingClientRect().top;

        const trigger = window.innerHeight - 120;

        if(top < trigger){

            item.style.opacity = "1";

            item.style.transform = "translateY(0)";

        }

    });

}

revealItems.forEach(item=>{

    item.style.opacity = "0";

    item.style.transform = "translateY(70px)";

    item.style.transition = ".8s ease";

});

window.addEventListener("scroll",reveal);

reveal();

/*=========================
    IMAGE HOVER ZOOM
=========================*/

document.querySelectorAll(".gallery img").forEach(img=>{

    img.addEventListener("mouseenter",()=>{

        img.style.transform="scale(1.06)";

    });

    img.addEventListener("mouseleave",()=>{

        img.style.transform="scale(1)";

    });

});

/*=========================
    BUTTON RIPPLE EFFECT
=========================*/

document.querySelectorAll(".btn,.btn-outline").forEach(button=>{

    button.addEventListener("click",function(e){

        const ripple=document.createElement("span");

        ripple.className="ripple";

        const rect=this.getBoundingClientRect();

        ripple.style.left=(e.clientX-rect.left)+"px";

        ripple.style.top=(e.clientY-rect.top)+"px";

        this.appendChild(ripple);

        setTimeout(()=>{

            ripple.remove();

        },600);

    });

});

/*=========================
    SIMPLE PARALLAX HERO
=========================*/

const hero=document.querySelector(".hero");

window.addEventListener("scroll",()=>{

    let offset=window.pageYOffset;

    hero.style.backgroundPositionY=offset*0.45+"px";

});

/*=========================
    CONSOLE MESSAGE
=========================*/

console.log(

"%cLa Tavola Website by Kaushal Kumar",

"color:gold;font-size:18px;font-weight:bold;"

);