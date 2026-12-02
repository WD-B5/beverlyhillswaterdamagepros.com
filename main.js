(function(){
var b=document.querySelector('.burger'),n=document.querySelector('.mainnav'),h=document.documentElement;
if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');b.textContent=o?'\u00D7':'\u2630';h.style.overflow=o?'hidden':'';h.classList.toggle('menu-open',o);});}
document.querySelectorAll('.dd>button').forEach(function(x){x.addEventListener('click',function(){var d=x.parentNode;d.classList.toggle('open');x.setAttribute('aria-expanded',d.classList.contains('open')?'true':'false');});});
})();
