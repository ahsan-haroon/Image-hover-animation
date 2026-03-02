let elems = document.querySelectorAll(".elem");
elems.forEach(function(val){
    let img = val.querySelector("img");
    val.addEventListener("mouseenter", function () {
        img.style.opacity = 1;
    });
    val.addEventListener("mouseleave", function () {
        img.style.opacity = 0;
    });
    val.addEventListener("mousemove", function (e) {
        // Get mouse position relative to the current div
        const rect = val.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        img.style.left = x + "px";
        img.style.top = y + "px";
    });
});
