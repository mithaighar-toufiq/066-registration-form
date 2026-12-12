const $=id=>document.getElementById(id);
function setErr(id,msg){$("e-"+id).textContent=msg;const el=$(id);if(el)el.className=msg?"bad":"ok";return !msg;}
function ageFrom(dob){const d=new Date(dob),now=new Date();let a=now.getFullYear()-d.getFullYear();
 if(now.getMonth()<d.getMonth()||(now.getMonth()===d.getMonth()&&now.getDate()<d.getDate()))a--;return a;}
function pwScore(p){let s=0;if(p.length>=8)s++;if(p.length>=12)s++;if(/[a-z]/.test(p)&&/[A-Z]/.test(p))s++;if(/\d/.test(p))s++;if(/[^A-Za-z0-9]/.test(p))s++;return s;}
function validate(){
 let ok=true;
 ok=setErr("name",$("name").value.trim().length>=3?"":"Name must be at least 3 characters.")&&ok;
 ok=setErr("email",/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test($("email").value.trim())?"":"Enter a valid email address.")&&ok;
 ok=setErr("phone",/^[6-9]\d{9}$/.test($("phone").value.trim())?"":"Enter a valid 10-digit mobile starting 6-9.")&&ok;
 const dob=$("dob").value;let dobMsg="";
 if(!dob)dobMsg="Date of birth is required.";else{const a=ageFrom(dob);if(a<13)dobMsg="You must be at least 13 years old (age "+a+").";if(a>120)dobMsg="That date looks incorrect.";}
 ok=setErr("dob",dobMsg)&&ok;
 const p=$("pw").value,score=pwScore(p);
 $("meter").style.width=(score*20)+"%";$("meter").style.background=score>=4?"#16a34a":score>=3?"#f59e0b":"#dc2626";
 ok=setErr("pw",score>=3?"":"Password too weak: use 8+ chars with upper, lower, digit and symbol.")&&ok;
 ok=setErr("pw2",p&&p===$("pw2").value?"":"Passwords do not match.")&&ok;
 ok=setErr("city",$("city").value.trim()?"":"City is required.")&&ok;
 $("e-terms").textContent=$("terms").checked?"":"You must agree to the terms.";ok=$("terms").checked&&ok;
 return ok;}
document.querySelectorAll("input").forEach(i=>i.addEventListener("input",validate));
async function sha256(text){const buf=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(text));
 return Array.from(new Uint8Array(buf)).map(b=>b.toString(16).padStart(2,"0")).join("");}
function showSummary(r){$("summary").innerHTML="<p><b>Name:</b> "+r.name.replace(/</g,"&lt;")+"</p><p><b>Email:</b> "+r.email.replace(/</g,"&lt;")+
 "</p><p><b>Phone:</b> +91 "+r.phone+"</p><p><b>Age:</b> "+r.age+"</p><p><b>City:</b> "+r.city.replace(/</g,"&lt;")+
 "</p><p><b>Registered:</b> "+r.when+"</p><p style='color:#166534'><b>Registration successful.</b> Plain password was not stored.</p>";}
$("form").addEventListener("submit",async e=>{e.preventDefault();if(!validate())return;
 const record={name:$("name").value.trim(),email:$("email").value.trim(),phone:$("phone").value.trim(),
 age:ageFrom($("dob").value),city:$("city").value.trim(),when:new Date().toLocaleString(),
 passwordHash:await sha256($("pw").value)};
 localStorage.setItem("registration",JSON.stringify(record));showSummary(record);$("pw").value="";$("pw2").value="";});
$("clear").onclick=()=>{localStorage.removeItem("registration");$("summary").innerHTML="<p>Saved registration cleared.</p>";};
try{const saved=JSON.parse(localStorage.getItem("registration")||"null");if(saved)showSummary(saved);}catch(e){}
