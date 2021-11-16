const SLIDES = $(".slide");
const DOTS = $(".dot");

function nextSlide() {
  let nextNum = SLIDES.index($(".slide:not(.hidden)")) + 1 + 1; /* +1 for 0-index array */
  if (nextNum > SLIDES.length) {
    nextNum = 1;
  }
  showSlide(nextNum);
}

function prevSlide() {
  let prevNum = SLIDES.index($(".slide:not(.hidden)")) - 1 + 1; /* +1 for 0-index array */
  if (prevNum <= 0) {
    prevNum = SLIDES.length;
  }
  showSlide(prevNum);
}

function showSlide(num) {
  let index = num - 1;
  let currentSlide = SLIDES.eq(index);
  let currentDot = DOTS.eq(index);

  $(".slide").addClass("hidden");
  $(currentSlide).removeClass("hidden");
  $(".dot").removeClass("dot-current");
  $(currentDot).addClass("dot-current");
}

$("#arrow-left").click(function() {
  prevSlide();
});

$("#arrow-right").click(function() {
  nextSlide();
});

$("#dot1").click(function() {
  showSlide(1);
});

$("#dot2").click(function() {
  showSlide(2);
});

$("#dot3").click(function() {
  showSlide(3);
});
