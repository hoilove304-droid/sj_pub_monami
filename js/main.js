$(document).ready(function(){
    let i=0;
    
    $(".mall_img ul").height($(".mall_img ul").width());
    $('.pd_content').css({'z-index':'0'});
   
    
    $('.scroll_right').click(next);

    
    function next(){
        if(i<4){
        i++;
        $('section').eq(i).animate({'left':0},1000);
        if(i>0){
            
            $('.scroll_left').css({'visibility':'visible'});
            $('.more > a > span').css({'background-color':'#000000'});
            $('.scroll_left > a, .scroll_right > a').css({'color':'#000000'});
            $('.scroll_left > span, .scroll_right > span').css({'background-color':'#000000'});
            $('.scroll_left > a').css({'display':'block'});
            $('.scroll_left > span').css({'display':'block'});
            $('.bott_text > a:nth-child(1)').css({'color':'#323232'});
            $('.bott_text > span:nth-child(2)').css({'color':'#323232'});
            $('.logo h1 img').attr("src", "img/b_logo.png");
            $('.scroll_right').addClass("on");
            $('.pd_content').css({'z-index':'0'});
            
        };
        }if(i == 3){
            $('.scroll_right').css({'display':'none'});
        }if(i == 1){
            $('.pd_content').css({'z-index':'2'});
        };

        
    };

    
    $('.scroll_left').click(prev);
        
    function prev(){
        if(i>0){
        
        $('section').eq(i).animate({'left':'100%'},1000,function(){
            if(i == 1){
                $('.pd_content').css({'z-index':'1'});
            }
        });
        $('.scroll_right').css({'display':'block'});
        i--

        if(i==0){
            $('.scroll_left').css({'visibility':'hidden'});
            $('.logo h1 img').attr("src", "img/w_logo.png");
            $('.more > a > span').css({'background-color':'#ffffff'});
            $('.scroll_right > a').css({'color':'#ffffff'});
            $('.scroll_right > span').css({'background-color':'#ffffff'});
            $('.scroll_left > a').css({'display':'none'});
            $('.scroll_left > span').css({'display':'none'});
            $('.bott_text > a:nth-child(1)').css({'color':'#ffffff'});
            $('.bott_text > span:nth-child(2)').css({'color':'#ffffff'});
            $('.scroll_right').removeClass("on");
            
        };
        };
    };

    
    
    $(window).on('wheel', function(event){
        if(!$('section').is(":animated")){
        if (event.originalEvent.wheelDelta > 0 || event.originalEvent.detail < 0) {
            // scroll up
            prev();
        }
        else {
            // scroll down
            next();
        }
    }
    });


    $('.mall_img li:gt(0)').hide();

        setInterval(function(){
            $('.mall_img li:first').fadeOut(1500).next().fadeIn(1500);
            $('.mall_img li:first').appendTo('.mall_img ul');
        },3000);

    
        

    
    
});
    $(window).resize(function(){
        $(".mall_img ul").height($(".mall_img ul").width());
    });

