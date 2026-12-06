(function(){
var courses=[
{t:"Machine Learning Foundations",c:"Data Science",l:"Beginner",h:42,r:4.8,n:"184k",p:"Stanford Online",g:["#3a30d0","#7b3fe4"]},
{t:"Python for Everybody",c:"Programming",l:"Beginner",h:30,r:4.9,n:"312k",p:"University of Michigan",g:["#0f8fb5","#0fb5a6"]},
{t:"Full-Stack Web Development",c:"Programming",l:"Intermediate",h:64,r:4.7,n:"96k",p:"Hong Kong Univ. of Science",g:["#7b3fe4","#d946a8"]},
{t:"Financial Markets",c:"Business",l:"Beginner",h:33,r:4.8,n:"141k",p:"Yale University",g:["#1d4ed8","#0ea5e9"]},
{t:"Digital Marketing Strategy",c:"Business",l:"Intermediate",h:28,r:4.6,n:"78k",p:"Wharton Online",g:["#c2410c","#f59e0b"]},
{t:"Data Visualization with Tableau",c:"Data Science",l:"Intermediate",h:24,r:4.7,n:"65k",p:"UC Davis",g:["#0f766e","#34d399"]},
{t:"UX Design Fundamentals",c:"Design",l:"Beginner",h:36,r:4.8,n:"112k",p:"CalArts",g:["#be185d","#f472b6"]},
{t:"Cloud Architecture on AWS",c:"Programming",l:"Advanced",h:52,r:4.7,n:"54k",p:"Amazon Web Services",g:["#312e81","#3a30d0"]},
{t:"The Science of Well-Being",c:"Personal Growth",l:"Beginner",h:19,r:4.9,n:"268k",p:"Yale University",g:["#047857","#2dd4bf"]}
];
var people=[
{n:"Dr. Meera Iyer",r:"Machine Learning",d:"Former research lead with 14 years of experience teaching applied AI to working engineers.",g:["#3a30d0","#7b3fe4"]},
{n:"Daniel Okafor",r:"Web Engineering",d:"Principal engineer who has shipped products used by millions and mentors new developers.",g:["#0f8fb5","#0fb5a6"]},
{n:"Prof. Hannah Lindqvist",r:"Finance",d:"Economist and author who makes capital markets approachable for first-time learners.",g:["#1d4ed8","#0ea5e9"]},
{n:"Rohan Malhotra",r:"Data Visualization",d:"Analytics director focused on turning messy datasets into stories decision makers trust.",g:["#0f766e","#34d399"]},
{n:"Sofia Marchetti",r:"Product Design",d:"Design lead who has built research-driven design systems for global consumer brands.",g:["#be185d","#f472b6"]},
{n:"Dr. Kwame Boateng",r:"Cloud Computing",d:"Solutions architect and certified trainer helping teams move to scalable infrastructure.",g:["#312e81","#3a30d0"]},
{n:"Aiko Tanaka",r:"Digital Marketing",d:"Growth strategist who has led acquisition programs across Asia and Europe.",g:["#c2410c","#f59e0b"]},
{n:"Dr. Elena Petrova",r:"Psychology",d:"Clinical psychologist translating behavioral research into habits anyone can practice.",g:["#047857","#2dd4bf"]}
];
function q(s,r){return(r||document).querySelector(s)}
function init(s){return s.split(" ").map(function(w){return w[0]}).join("").replace(/[^A-Za-z]/g,"").slice(0,2)}
var pages=[["index.html","Home"],["courses.html","Courses"],["instructors.html","Instructors"],["pricing.html","Pricing"],["about.html","About"],["contact.html","Contact"]];
var here=location.pathname.split("/").pop()||"index.html";
var hd=q("#site-header");
if(hd){
hd.className="site-header";
hd.innerHTML='<div class="container nav"><a class="brand" href="index.html"><i>L</i>LearnSphere</a><ul class="menu" id="menu">'+pages.map(function(p){return'<li><a href="'+p[0]+'"'+(p[0]===here?' class="active" aria-current="page"':"")+">"+p[1]+"</a></li>"}).join("")+'</ul><a class="btn btn-primary desk" href="courses.html">Start learning</a><button class="burger" id="burger" aria-label="Toggle menu" aria-expanded="false"><span></span></button></div>';
var b=q("#burger"),m=q("#menu");
b.addEventListener("click",function(){var o=m.classList.toggle("open");b.setAttribute("aria-expanded",o)});
m.addEventListener("click",function(e){if(e.target.tagName==="A"){m.classList.remove("open");b.setAttribute("aria-expanded","false")}});
}
var ft=q("#site-footer");
if(ft){
ft.className="site-footer";
ft.innerHTML='<div class="container"><div class="foot"><div><a class="brand" href="index.html"><i>L</i>LearnSphere</a><p>Open online courses from leading universities and industry experts, available to anyone, anywhere.</p></div><div><h4>Explore</h4><ul><li><a href="courses.html">All courses</a></li><li><a href="instructors.html">Instructors</a></li><li><a href="pricing.html">Pricing</a></li></ul></div><div><h4>Company</h4><ul><li><a href="about.html">About us</a></li><li><a href="contact.html">Contact</a></li><li><a href="pricing.html">FAQ</a></li></ul></div><div><h4>Support</h4><ul><li>help@learnsphere.org</li><li>+91 135 555 0142</li><li>Mon to Fri, 9am to 6pm</li></ul></div></div><div class="legal"><span>&copy; '+new Date().getFullYear()+' LearnSphere. All rights reserved.</span><span>Learning without borders.</span></div></div>';
}
function card(c){
return'<article class="card"><div class="thumb" style="background:linear-gradient(135deg,'+c.g[0]+","+c.g[1]+')"><span class="tag">'+c.l+"</span><b>"+c.t.charAt(0)+'</b></div><div class="body"><h3>'+c.t+'</h3><p class="by">'+c.p+'</p><div class="meta"><span><strong>'+c.r+"</strong> rating</span><span>"+c.h+" hours</span><span>"+c.n+" learners</span></div></div></article>"
}
var fg=q("#featured-grid");
if(fg)fg.innerHTML=courses.slice(0,3).map(card).join("");
var cg=q("#course-grid");
if(cg){
var cat="All",term="",empty=q("#empty");
var cats=["All"].concat(courses.map(function(c){return c.c}).filter(function(v,i,a){return a.indexOf(v)===i}));
var chips=q("#chips");
chips.innerHTML=cats.map(function(c,i){return'<button class="chip'+(i?"":" on")+'" data-c="'+c+'">'+c+"</button>"}).join("");
function draw(){
var list=courses.filter(function(c){return(cat==="All"||c.c===cat)&&(c.t+c.p).toLowerCase().indexOf(term)>-1});
cg.innerHTML=list.map(card).join("");
empty.style.display=list.length?"none":"block";
}
chips.addEventListener("click",function(e){
var t=e.target.closest(".chip");if(!t)return;
cat=t.dataset.c;
chips.querySelectorAll(".chip").forEach(function(x){x.classList.toggle("on",x===t)});
draw();
});
q("#search").addEventListener("input",function(e){term=e.target.value.trim().toLowerCase();draw()});
draw();
}
var ig=q("#instructor-grid");
if(ig)ig.innerHTML=people.map(function(p){return'<article class="card person"><div class="avatar" style="background:linear-gradient(135deg,'+p.g[0]+","+p.g[1]+')">'+init(p.n.replace(/^(Dr\.|Prof\.)\s*/,""))+"</div><h3>"+p.n+'</h3><div class="role">'+p.r+"</div><p>"+p.d+"</p></article>"}).join("");
var counters=document.querySelectorAll("[data-count]");
if(counters.length&&"IntersectionObserver" in window){
var io=new IntersectionObserver(function(es){es.forEach(function(e){
if(!e.isIntersecting)return;io.unobserve(e.target);
var el=e.target,to=+el.dataset.count,suf=el.dataset.suffix||"",t0=null;
function step(t){if(!t0)t0=t;var p=Math.min((t-t0)/1400,1);el.textContent=Math.round(to*(1-Math.pow(1-p,3)))+suf;if(p<1)requestAnimationFrame(step)}
requestAnimationFrame(step);
})},{threshold:.4});
counters.forEach(function(c){io.observe(c)});
}
var tg=q("#billing");
if(tg){
tg.addEventListener("click",function(e){
var b=e.target.closest("button");if(!b)return;
tg.querySelectorAll("button").forEach(function(x){x.classList.toggle("on",x===b)});
var y=b.dataset.mode==="year";
document.querySelectorAll("[data-m]").forEach(function(p){p.firstChild.nodeValue="$"+(y?p.dataset.y:p.dataset.m);p.lastChild.textContent=y?"/month, billed yearly":"/month"});
});
}
var f=q("#contact-form");
if(f){
f.addEventListener("submit",function(e){
e.preventDefault();
var ok=true;
f.querySelectorAll("[data-v]").forEach(function(i){
var v=i.value.trim(),msg="";
if(!v)msg="This field is required.";
else if(i.type==="email"&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))msg="Enter a valid email address.";
else if(i.tagName==="TEXTAREA"&&v.length<15)msg="Please write at least 15 characters.";
i.parentNode.querySelector(".err").textContent=msg;
i.setAttribute("aria-invalid",!!msg);
if(msg)ok=false;
});
var s=q("#sent");
if(ok){f.reset();s.style.display="block";s.textContent="Thanks for reaching out. Our team will reply within one working day."}
else s.style.display="none";
});
}
})();
