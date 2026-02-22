const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }
    });
},{threshold:0.2});

document.querySelectorAll(".hidden").forEach(el=>{
    observer.observe(el);
});

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", ()=>{
    let current = "";

    sections.forEach(section=>{
        const sectionTop = section.offsetTop - 200;
        if(pageYOffset >= sectionTop){
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(a=>{
        a.classList.remove("active");
        if(a.getAttribute("href") === "#" + current){
            a.classList.add("active");
        }
    });
});