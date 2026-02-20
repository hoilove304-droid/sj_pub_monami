$(document).ready(function(){
    let c=0;

    $('.product > p').click(function(){
        if(c == 0){
            $('.pd_content2').css({'display':'block'});
            c++;
        }else if(c == 1){
            $('.pd_content3').css({'display':'block'});
        }
    });


    $('.pd_nav li').click(function(){
        let idx = $(this).index();
        
        $('.pd_content2').css({'display':'none'});
        $('.pd_content3').css({'display':'none'});
        if(idx != 0){
            $('.product > p').css({'display':'none'});
        }else{
            $('.product > p').css({'display':'block'});
        }
        $('.pd_ct').css({'display':'none'});
        $('.pd_ct').eq(idx).css({'display':'block'});
    });


});