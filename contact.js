document.querySelector(".contact-form").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Thank you for contacting ShopEasy!");
    this.reset();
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