// Runs after the page has loaded
$(function () {
  // Current year in the footer (plain JavaScript)
  document.getElementById('year').textContent = new Date().getFullYear();

  // Dark / light mode, remembered between pages with localStorage
  function setTheme(dark) {
    $('body').toggleClass('dark', dark);
    $('#themeBtn').text(dark ? 'Light mode' : 'Dark mode');
  }
  let saved = false;
  try { saved = localStorage.getItem('theme') === 'dark'; } catch (e) {}
  setTheme(saved);
  $('#themeBtn').on('click', function () {
    const dark = !$('body').hasClass('dark');
    setTheme(dark);
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
  });

  // Mobile menu
  $('#menuBtn').on('click', function () {
    $(this).attr('aria-expanded', $(this).attr('aria-expanded') !== 'true');
    $('#menu').slideToggle(200);
  });
  // Remove jQuery's inline style when the screen becomes wide again
  $(window).on('resize', function () {
    if (window.innerWidth > 640) $('#menu').removeAttr('style');
  });

  // Fade the cards in one after another
  $('.reveal').hide().each(function (i) { $(this).delay(i * 80).fadeIn(350); });

  // Resume page: expand or collapse all sections
  $('#toggleAll').on('click', function () {
    const collapse = $(this).text() === 'Collapse all';
    $('.card > :not(h2)')[collapse ? 'slideUp' : 'slideDown']();
    $(this).text(collapse ? 'Expand all' : 'Collapse all');
  });
  $('#printBtn').on('click', () => window.print());

  // Back to top button
  $(window).on('scroll', function () { $('#topBtn').toggle($(this).scrollTop() > 250); });
  $('#topBtn').on('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Contact form validation: each rule has a test and an error message
  const rules = {
    name:    [v => /^[A-Za-z][A-Za-z .]{2,}$/.test(v), 'Enter your name (letters, at least 3).'],
    email:   [v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'Enter a valid email address.'],
    phone:   [v => /^[6-9]\d{9}$/.test(v), 'Enter a 10-digit mobile number.'],
    message: [v => v.length >= 10, 'Write at least 10 characters.']
  };
  function validate(id) {
    const $field = $('#' + id);
    const ok = rules[id][0]($.trim($field.val()));
    $field.toggleClass('invalid', !ok).next('small').text(ok ? '' : rules[id][1]);
    return ok;
  }
  $('#contactForm').on('submit', function (e) {
    e.preventDefault();
    // map() checks every field, so all errors appear together
    if (!Object.keys(rules).map(validate).every(Boolean)) {
      $('#status').text('');
      return;
    }
    // A static site has no server, so open the visitor's email app
    const text = $('#message').val() + '\n\nFrom: ' + $('#name').val() +
      '\nEmail: ' + $('#email').val() + '\nPhone: ' + $('#phone').val();
    window.location.href = 'mailto:' + $(this).data('to') +
      '?subject=Portfolio enquiry&body=' + encodeURIComponent(text);
    $('#status').text('Your email app should open. Press Send there to deliver the message.');
  });
});
