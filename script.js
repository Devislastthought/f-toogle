$(document).ready(function () {

  $(".faq-question").on("click", function () {

    // Find the answer div right after the clicked button
    var $answer = $(this).next(".faq-answer");

    // Find the + / - icon inside the button
    var $icon = $(this).find(".icon");

    // Slide the answer open or closed
    $answer.slideToggle(300);

    // Change the icon depending on whether answer is now visible
    if ($answer.is(":visible")) {
      $icon.text("-");
    } else {
      $icon.text("+");
    }

  });

});
