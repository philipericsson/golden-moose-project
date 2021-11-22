// $(window).resize(function() {
//   if ($(window).width() < 800) {
      $("#accordion1").click(function() {
        if ($(".content1").hasClass("active")) {
          $(".content1").removeClass("active");
        } else {
          $(".content1").addClass("active");
        }
      });

      $("#accordion2").click(function() {
        if ($(".content2").hasClass("active")) {
          $(".content2").removeClass("active");
        } else {
          $(".content2").addClass("active");
        }
      });

      $("#accordion3").click(function() {
        if ($(".content3").hasClass("active")) {
          $(".content3").removeClass("active");
        } else {
          $(".content3").addClass("active");
        }
      });

      $("#accordion4").click(function() {
        if ($(".content4").hasClass("active")) {
          $(".content4").removeClass("active");
        } else {
          $(".content4").addClass("active");
        }
      });

      $("#accordion5").click(function() {
        if ($(".content5").hasClass("active")) {
          $(".content5").removeClass("active");
        } else {
          $(".content5").addClass("active");
        }
      });
//   } else {
//     // TODO: snippet(s) to respond when the screen size greater than or equal to the TODO_SCREEN_WIDTH
//   }
// });
