document.getElementById('year').textContent = new Date().getFullYear();
function demoSubmit(ev){
  ev.preventDefault();
  var f = ev.target;
  var val = function(n){ var el = f.elements.namedItem(n); return el && el.value ? el.value.trim() : ''; };
  var body = [
    'Name: ' + val('name'),
    'Email: ' + val('email'),
    'Country: ' + val('country'),
    'Product of interest: ' + val('product'),
    '',
    'Message:',
    val('message')
  ].join('\\n');
  var href = 'mailto:heron.decking@gmail.com'
    + '?subject=' + encodeURIComponent('Website inquiry - WPC decking quotation')
    + '&body=' + encodeURIComponent(body);
  window.location.href = href;
  document.querySelector('.form-status').textContent = 'Your email app should open with your inquiry pre-filled. Press Send in your email client to deliver it.';
  return false;
}
