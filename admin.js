const users=[['Ada O.','Free',true],['David K.','Pro',true],['Mary T.','Free',false]];
function draw(){
document.querySelector('#total').textContent=users.length;
document.querySelector('#active').textContent=users.filter(u=>u[2]).length;
document.querySelector('#users').innerHTML=users.map((u,i)=>`<div class="row"><p>${u[0]}<small>${u[1]} · ${u[2]?'Active':'Suspended'}</small></p><button onclick="users[${i}][2]=!users[${i}][2];draw()">${u[2]?'Suspend':'Restore'}</button></div>`).join('');
}
draw();
