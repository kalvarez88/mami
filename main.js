// slider 

const slider = document.getElementById("slider");
const totalImagenes = slider.children.length;

let index = 0;

setInterval(() => {
  index++;

  if(index >= totalImagenes){
    index = 0;
  }

  slider.style.transform = `translateX(-${index * 100}%)`;

}, 4000);

// efecto paralax

