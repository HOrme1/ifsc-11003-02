
$(document).ready(function() {

    $('.fade').slick({
      dots: false,
      infinite: true,
      speed: 0,
      fade: true,
      slide: 'div',
      cssEase: 'linear',
      autoplay: false,
      autoplaySpeed: 1,
      arrows: true,
    });

    $('#startCarouselButton').on('click', function() {
      document.getElementById('myDialog').close();
      $('.fade').slick('slickPlay');
    });

});