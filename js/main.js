// Innovative component: "Plan your path" personalized guide
(function(){
var paths={
 student:{t:"Your research path",l:[["Culture and traditions","culture.html"],["Food and eating customs","food.html"],["Reliable sources to cite","resources.html"]],c:["Pick one topic, such as holidays or hospitality","Read the culture page, then verify facts with official links","Cite the sources listed on Resources"]},
 mover:{t:"Your relocation path",l:[["Daily life and communication","daily-life.html"],["Transportation and regions","travel.html"],["Official guides for residents","resources.html"]],c:["Learn ten basic Turkish phrases","Compare regions before choosing a city","Check official rules for residence and business"]},
 traveler:{t:"Your visit path",l:[["Food to try","food.html"],["Customs and manners","culture.html"],["Getting around","travel.html"]],c:["Learn how to greet and thank people","Get a transit card in big cities","Try a local breakfast and tea"]}};
var box=document.getElementById("path-result");
if(box){document.querySelectorAll("#picker [data-goal]").forEach(function(b){
 b.addEventListener("click",function(){
  var p=paths[b.dataset.goal];
  document.querySelectorAll("#picker [data-goal]").forEach(function(x){x.classList.remove("active");x.setAttribute("aria-pressed","false")});
  b.classList.add("active");b.setAttribute("aria-pressed","true");
  box.innerHTML="<h3 class='h5'>"+p.t+"</h3><div class='row'><div class='col-md-6'><h4 class='h6'>Read next</h4><ul>"+p.l.map(function(x){return "<li><a href='"+x[1]+"'>"+x[0]+"</a></li>"}).join("")+"</ul></div><div class='col-md-6'><h4 class='h6'>Checklist</h4>"+p.c.map(function(x,i){return "<div class='form-check'><input class='form-check-input' type='checkbox' id='c"+i+"'><label class='form-check-label' for='c"+i+"'>"+x+"</label></div>"}).join("")+"</div></div>";
 });});}
var s=document.getElementById("phrase-search");
if(s){s.addEventListener("input",function(){
 var q=s.value.toLowerCase();
 document.querySelectorAll("#phrases tbody tr").forEach(function(r){r.hidden=r.textContent.toLowerCase().indexOf(q)===-1});});}
})();

// Scroll effects: progress bar, reveal on scroll, counters, back-to-top
(function(){
document.documentElement.classList.add("js");
var bar=document.getElementById("progress"),top=document.getElementById("to-top");
function onScroll(){var h=document.documentElement,m=h.scrollHeight-h.clientHeight;
 if(bar)bar.style.width=(m>0?h.scrollTop/m*100:0)+"%";
 if(top)top.classList.toggle("show",h.scrollTop>600);}
window.addEventListener("scroll",onScroll,{passive:true});onScroll();
var els=document.querySelectorAll(".reveal");
if("IntersectionObserver" in window){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}})},{threshold:.12});
 els.forEach(function(el){io.observe(el)});
}else{els.forEach(function(el){el.classList.add("in")});}
var cs=document.querySelectorAll("[data-count]");
function run(el){var n=+el.dataset.count,t=0;var id=setInterval(function(){t+=Math.ceil(n/40);if(t>=n){t=n;clearInterval(id)}el.textContent=t},30);}
if("IntersectionObserver" in window){var co=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){run(e.target);co.unobserve(e.target)}})});cs.forEach(function(c){co.observe(c)});}
else{cs.forEach(function(c){c.textContent=c.dataset.count})}
})();

// Flip cards and saved checklist
(function(){
document.querySelectorAll(".flip").forEach(function(b){b.addEventListener("click",function(){var on=b.classList.toggle("on");b.setAttribute("aria-pressed",on)})});
var list=document.getElementById("checklist");
if(list){var boxes=list.querySelectorAll("input"),bar=document.getElementById("chk-bar"),key="turkey-checklist";
 var saved=[];try{saved=JSON.parse(localStorage.getItem(key)||"[]")}catch(e){}
 function upd(){var n=0,st=[];boxes.forEach(function(x){if(x.checked){n++;st.push(x.id)}});
  var p=Math.round(n/boxes.length*100);bar.style.width=p+"%";bar.textContent=p+"%";bar.parentNode.setAttribute("aria-valuenow",p);
  try{localStorage.setItem(key,JSON.stringify(st))}catch(e){}}
 boxes.forEach(function(x){x.checked=saved.indexOf(x.id)>-1;x.addEventListener("change",upd)});upd();}
})();
