const menuButton=document.querySelector(".menu-toggle");
const navLinks=document.querySelector(".nav-links");
if(menuButton&&navLinks){
  menuButton.addEventListener("click",()=>{
    const open=navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded",String(open));
    menuButton.setAttribute("aria-label",open?"Fermer le menu":"Ouvrir le menu");
  });
  navLinks.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded","false");
    menuButton.setAttribute("aria-label","Ouvrir le menu");
  }));
}
const year=document.querySelector("#year");
if(year)year.textContent=new Date().getFullYear();
