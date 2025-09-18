const q=[['Time complexity of binary search?','log n'],['Data structure with FIFO?','queue'],['Best avg sort: n log n?','merge']];
let i=0;
const ui=document.getElementById('ui');const out=document.getElementById('out');
ui.innerHTML='<input id="ans" placeholder="answer" /><button id="check">Check</button><button id="next">Next</button>';
function paint(msg=''){out.textContent=`Q${i+1}: ${q[i][0]}${msg?`\n${msg}`:''}`;}
ui.onclick=e=>{if(e.target.id==='check'){const a=document.getElementById('ans').value.trim().toLowerCase();paint(a===q[i][1]?'Correct':'Try again');}
if(e.target.id==='next'){i=(i+1)%q.length;document.getElementById('ans').value='';paint();}};paint();
