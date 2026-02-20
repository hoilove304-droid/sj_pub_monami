$(document).ready(function(){

    /*$('.more').click(function(){
        if($('.more_nav').css('display')=='block'){
            $('.more_nav').css({'display':'none'});
        }else{
            
        $('.more_nav').css({'display':'block'});
        }
    });--엑스 버튼 없을 때, 하나의 여러가지 동작*/ 
    

    $('.more').click(function(){
        $('.more_nav').css({'display':'block'});
        $('.more').css({'display':'none'});
    });
    $('.close_btn').click(function(){
        $('.more_nav').css({'display':'none'});
        $('.more').css({'display':'block'});
    });



    $('.main_menu > li').on("mouseenter", function(){

            $(this).parent().css({'height':'384px',"overflow":"visible"});
        
    });

    
    $('.main_menu').on("mouseleave", function(){

            $(this).css({'height':'67px',"overflow":"hidden"});

    })




    $('.main_menu > li').mouseover(function(){
        $(this).find('.sub_menu').stop().slideDown();
    });
    $('.main_menu > li').mouseout(function(){
        $(this).find('.sub_menu').stop().slideUp();
    });




    $(window).scroll(function(){
        var scrT = $(window).scrollTop();
        console.log($(document).height()+",  "+scrT);
        if(scrT >= $(document).height()-1150){
            $('.top_btn img').attr("src", "img/w_top.png");
        }else{
            $('.top_btn img').attr("src", "img/top.png");
        }
    });

});