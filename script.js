const items = document.querySelectorAll(".foo, .butterfly");

items.forEach(function(item){

    item.addEventListener("mouseover", move);

});

function move(){

    const x = Math.random() * 1000;
    const y = Math.random() * 650;

    this.style.left = x + "px";
    this.style.top = y + "px";

}