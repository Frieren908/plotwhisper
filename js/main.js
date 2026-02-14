$(document).ready(function(){
    var num = Math.floor(Math.random() * 7) + 1;
    $(".hero img").attr("src", "img/plotwhisper-hero" + num + ".jpg");

    $("nav").on("click","a",function(e){
        e.preventDefault();
        var a = $(this).attr("href");
        if(a.charAt(0) == "#"){
            $([document.documentElement, document.body]).animate({
                scrollTop: $(a).offset().top
            }, 600);
        } else {
            window.location = a;
        }
    });
});