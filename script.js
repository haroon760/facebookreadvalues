function myFunction(){
    var dots = document.getElementById("dots");
    var moreText = document.getElementById("seemore");
    var btnText = document.getElementById("mybttn");


    if(dots.style.display === "none"){
        dots.style.display = "inline";
        btnText.innerHTML = "Read more";
        moreText.style.display = "none";
    } else {
        dots.style.display = "none";
        btnText.innerHTML= "Read less";
        moreText.style.display = "inline";
    }

}
