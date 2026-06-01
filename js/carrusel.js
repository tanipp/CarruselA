
var imagenes=[
    "img/1.jpeg",
    "img/2.jpeg",
    "img/3.jpeg",
    "img/4.jpeg",
    "img/5.jpeg",
];
var i= 0;

document.getElementById("siguiente").addEventListener("click", () => {
 if (i < 5) { i++ }
 document.getElementById("img").setAttribute("src",imagenes[i]);
});

document.getElementById("anterior").addEventListener("click", () => {
    if (i > 0) { i-- }
    document.getElementById("img").setAttribute("src",imagenes[i]);
});