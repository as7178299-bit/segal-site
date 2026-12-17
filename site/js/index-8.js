/* משפט הסיום: השורות עולות, הנקודה נוחתת ושולחת גל אחד, פעם אחת כשמגיעים לקטע */
(function(){const r=document.getElementById('say');if(!r||!('IntersectionObserver' in window))return;r.classList.add('js');
new IntersectionObserver((es,o)=>{es.forEach(e=>{if(e.isIntersecting){r.classList.add('go');o.disconnect()}})},{threshold:.6}).observe(r)})();
