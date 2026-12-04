/**
 * BRACODEV Landing Page V2
 * Progress Bar Only - No smooth scroll
 */

// Progress bar only
var progressBar = document.createElement('div');
progressBar.style.cssText = 'position:fixed;top:0;left:0;height:3px;background:#22d3ee;width:0%;z-index:9999;';
document.body.appendChild(progressBar);

window.addEventListener('scroll', function() {
  var scrollTop = window.scrollY;
  var docHeight = document.documentElement.scrollHeight - window.innerHeight;
  if (docHeight > 0) {
    progressBar.style.width = ((scrollTop / docHeight) * 100) + '%';
  }
});

console.log('Progress bar loaded');