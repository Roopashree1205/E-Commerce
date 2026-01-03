var productcontainer = document.getElementById("products");
var search = document.getElementById("search");
var productlist = productcontainer.querySelectorAll(".products-box");

search.addEventListener("keyup", function(event) {
    var enteredValue = event.target.value.toUpperCase();
    for (var i = 0; i < productlist.length; i++) {
        var productname = productlist[i].querySelector("p").textContent;
        if (productname.toUpperCase().indexOf(enteredValue) < 0) {
            productlist[i].style.display = "none";
        } else {
            productlist[i].style.display = "block";
        }
    }
});
var sidenav=document.querySelector(".side-navbar")

function showNavbar()
{
sidenav.style.left="0";
}
function closeNavbar()
{
sidenav.style.left="-60%";
}
