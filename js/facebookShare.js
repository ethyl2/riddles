(function(d, s, id) {
  var js, fjs = d.getElementsByTagName(s)[0]
  if (d.getElementById(id)) return;
  js = d.createElement(s); js.id = id;
  js.src = "https://connect.facebook.net/en_US/sdk.js#xfbml=1&version=v3.0";
  fjs.parentNode.insertBefore(js, fjs);
}(document, 'script', 'facebook-jssdk'))

// Point the Facebook share button(s) at a new URL. The SDK may already have
// rendered the button, so swap in a fresh element and ask it to render again.
function setFacebookShareUrl(url) {
  document.querySelectorAll('.fb-share-button').forEach(button => {
    const fresh = document.createElement('div')
    fresh.className = 'fb-share-button'
    fresh.dataset.href = url
    fresh.dataset.layout = button.dataset.layout || 'button'
    fresh.dataset.lazy = button.dataset.lazy || 'true'
    button.replaceWith(fresh)
  })
  if (window.FB && window.FB.XFBML) {
    window.FB.XFBML.parse()
  }
}
