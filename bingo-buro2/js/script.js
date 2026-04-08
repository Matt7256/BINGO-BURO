function toggleMenu(){
  document.getElementById("sideMenu").classList.toggle("active");
}

function scrollToTop(){
  window.scrollTo({
    top:0,
    behavior:"smooth"
  });
}

window.onscroll = function(){
  const btn = document.getElementById("btnTop");
  if(btn){
    if(document.documentElement.scrollTop > 300){
      btn.style.display = "block";
    } else {
      btn.style.display = "none";
    }
  }
}
function toggleMenu() {
  const menu = document.getElementById("sideMenu");
  menu.classList.toggle("active");
}