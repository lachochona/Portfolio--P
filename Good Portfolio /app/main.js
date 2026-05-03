let slideIndex = 0;
showSlides();

function showSlides() {
  let i;

  let slides = document.getElementsByClassName("Duende");
  let dots = document.getElementsByClassName("dot");
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";  
  }
  slideIndex++;
  if (slideIndex > slides.length) {slideIndex = 1}    
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex-1].style.display = "block";  
  dots[slideIndex-1].className += " active";
  setTimeout(showSlides, 2000); // Change image every 2 seconds
}
let slideIndexDos = 0
function showSlidesdos() {
  let i;
  let slideIndex = 0;
  let slides = document.getElementsByClassName("Mixology");
  let dots = document.getElementsByClassName("dot");
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";  
  }
  slideIndexDos++;
  if (slideIndexDos > slides.length) {slideIndexDos = 1}    
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndexDos-1].style.display = "block";  
  dots[slideIndexDos-1].className += " active";
  setTimeout(showSlidesdos, 2000); // Change image every 2 seconds
}

showSlidesdos()
let slideIndexTres = 0;
function showSlidestres() {
  let i;
  let slides = document.getElementsByClassName("Botanico");
  let dots = document.getElementsByClassName("dot");
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";  
  }
  slideIndexTres++;
  if (slideIndexTres > slides.length) {slideIndexTres = 1}    
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndexTres-1].style.display = "block";  
  dots[slideIndexTres-1].className += " active";
  setTimeout(showSlidestres, 2000); // Change image every 2 seconds
}
showSlidestres()