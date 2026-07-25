
  (function ($) {
  
  "use strict";

    // NAVBAR
    $(window).scroll(function() {    
        var scroll = $(window).scrollTop();

        if (scroll >= 50) {
            $(".navbar").addClass("sticky-nav");
        } else {
            $(".navbar").removeClass("sticky-nav");
        }
    });

    // BACKSTRETCH SLIDESHOW 
	//(Add more images to make slideshow)
    $('#passage').backstretch([
      "images/reading_bible.jpg" 
      //"images/student_connect_tables.jpg",
      //"images/free_toasties.jpg"
    ],  {duration: 2000, fade: 750});
    
  })(window.jQuery);


