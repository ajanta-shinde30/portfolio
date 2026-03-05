function showMessage(){
alert("Thank you for visiting my portfolio!");
}

console.log("Portfolio Loaded");


const bars = document.querySelectorAll(".progress-bar");

bars.forEach(bar => {
    const value = bar.getAttribute("data-progress");
    setTimeout(() => {
        bar.style.width = value;
    }, 500);
});
