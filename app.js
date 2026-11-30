const cards=[["Google Review Card"],["Instagram Card"],["Menu Card"],["WhatsApp Card"]];
const q=[0,0,0,0],$=id=>document.getElementById(id),rs=n=>"₹"+n.toLocaleString("en-IN");
function calc(){const combos=Math.min(...q),n=q.reduce((a,b)=>a+b),total=combos*1999+(n-combos*4)*799;return{combos,n,total}}
function text(){const{combos,total}=calc();
return["Tap Go order",...cards.map((c,i)=>q[i]?`${c[0]}: ${q[i]}`:"").filter(Boolean),combos?`Combos applied: ${combos}`:"",`Total: ${rs(total)}`,`Name: ${$("name").value.trim()}`,`Business: ${$("shop").value.trim()}`,`Mobile: ${$("phone").value.trim()}`,`Address: ${$("addr").value.trim()}`].filter(Boolean).join("\n")}
function problem(){if(!calc().n)return"Please choose at least one card.";
if(!$("name").value.trim()||!$("shop").value.trim())return"Please enter your name and business name.";
if($("phone").value.replace(/\D/g,"").length<10)return"Please enter a 10 digit mobile number.";
if(!$("addr").value.trim())return"Please enter your address.";return""}
function draw(){const{combos,n,total}=calc();q.forEach((v,i)=>$("q"+i).textContent=v);
$("count").textContent=n+(n===1?" card":" cards")+(combos?" (combo applied)":"");$("total").textContent=rs(total);
$("send").href="https://wa.me/918294046694?text="+encodeURIComponent(text());$("msg").textContent=""}
document.addEventListener("click",e=>{const b=e.target.closest("[data-i]");if(b){const i=+b.dataset.i;q[i]=Math.max(0,q[i]+ +b.dataset.d);draw()}});
document.addEventListener("input",draw);
$("combo").onclick=()=>{q.forEach((v,i)=>q[i]++);draw()};
$("send").onclick=e=>{const p=problem();if(p){e.preventDefault();$("msg").textContent=p}else $("msg").textContent="Remember to press Send in WhatsApp."};
draw();
