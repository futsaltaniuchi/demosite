{
  const swiper=new Swiper(".swiper",{

    //ループ
    loop:true,
    //動き方 slide fade cube flip coverflow
    effect:'slide',
    //スピード
    speed:3000,
    //縦か横か horizontal vertical
    derection:'horizontal',
    //初期表示スライド
    initialSlide:0,
    //スライドを何枚表示するか
    slidesPerView:1,
    //スライドとスライドの余白
    spaceBetween:0,
    //
    centeredSlides:true,
    //カーソル
    grabCursor:true,
    autoplay:{
      delay:0,
    },
   
    //ページネーション
    pagination:{
      el:".swiper-pagination"
    },

    navigation:{
      nextEl:".swiper-button-next",
      prevEl:".swiper-button-prev"
    },
  });
}






$(document).ready(function(){

    //イベント処理を記載
    $('.mainvisual').addClass('show');


    // jQuery
$(window).on('scroll', function() {
    let about = $('.about');
    let offset = about.offset().top;        // about要素の上端位置が一番上から何pxか？→絶対位置
    let scroll = $(window).scrollTop();     // ユーザーがブラウザでどれだけスクロールしたかの値。
    let windowHeight = $(window).height();  // ブラウザの表示されている画面（ウィンドウ）の高さ
  
    if (scroll > offset - windowHeight + 100) {
      about.addClass('show');
    }
    
  });

  $(window).on('scroll', function() {
    let bicycle = $('.bicycle');
    let offset = bicycle.offset().top;        // bicycle要素の上端位置が一番上から何pxか？→絶対位置
    let scroll = $(window).scrollTop();     // ユーザーがブラウザでどれだけスクロールしたかの値。
    let windowHeight = $(window).height();  // ブラウザの表示されている画面（ウィンドウ）の高さ
  
    if (scroll > offset - windowHeight + 200) {
        bicycle.addClass('show');
    }
  });
});


$(document).ready(function(){
  
  let pagetop = $('.go-top');
  $(window).scroll(function(){
    if($(this).scrollTop()>200){
      pagetop.fadeIn();
    }else{
      pagetop.fadeOut();
    }
  });

});

$(document).ready(function(){
  $(".go-top").on('click',function(e){
    e.preventDefault();// aタグの場合、リンク遷移を無効化
    $('html, body').animate({
       scrollTop: 0 
      }, 3000); 
  });
});

  
  