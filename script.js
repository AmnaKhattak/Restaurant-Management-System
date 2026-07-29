$(document).ready(function () {
  $('a.nav-link[href^="#"]').on('click', function (e) {
    e.preventDefault();
    var target = this.hash;
    $('html, body').animate({
      scrollTop: $(target).offset().top - 70 // Subtracting navbar height
    }, 800);
  });

  $('#contactForm').on('submit', function (e) {
    e.preventDefault();
    
    const submitBtn = $(this).find('button[type="submit"]');
    const originalText = submitBtn.text();
    
    submitBtn.text('SENDING...').prop('disabled', true);

    setTimeout(function() {
      alert('Thank you for connecting with NOORD. We will contact you soon!');
      $('#contactForm')[0].reset(); // Reset form
      submitBtn.text(originalText).prop('disabled', false);
    }, 1500);
  });

  $(window).scroll(function () {
    if ($(this).scrollTop() > 50) {
      $('.navbar').addClass('shadow-sm').css('transition', '0.3s');
    } else {
      $('.navbar').removeClass('shadow-sm');
    }
  });
});