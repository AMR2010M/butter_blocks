let video = document.getElementById('video');
document.querySelectorAll('.session').forEach(session => {
  session.onclick = function () {
 video.setAttribute('src',session.id+'.mp4');
    video.style.display = 'block';
  };
  
});
let button=document.getElementById('dark');
if(localStorage.getItem('dark')==0 ||localStorage.getItem('dark')==1 ){

}
else{
   localStorage.setItem('dark','0') ; 

}
button.onclick=function(){
    if(localStorage.getItem('dark')=='0' ){

     localStorage.setItem('dark','1') ; 

document.querySelectorAll('.dp').forEach(element => {
 element.style.backgroundColor='rgb(61, 1, 139)';
 
});
document.querySelectorAll('.black').forEach(element2 => {
 element2.style.backgroundColor='rgba(0, 0, 0, 1)';
 
});
document.querySelectorAll('.black').forEach(element2 => {
 element2.style.backgroundColor='rgba(0, 0, 0, 1)';
 
});
document.querySelectorAll('.modern').forEach(myelement => {
myelement.style.backgroundColor='rgba(31, 0, 65, 1)';
myelement.style.color='rgba(255, 255, 255, 1)';
 
});
document.querySelectorAll('.modern2').forEach(myelement => {
myelement.style.backgroundColor='rgba(31, 0, 65, 1)';
myelement.style.color='rgba(255, 255, 255, 1)';
 
});
document.querySelectorAll('.white').forEach(myelement => {

myelement.style.color='rgba(255, 255, 255, 1)';
 
});
button.innerText='الوضع المشرق';
}
else{
      localStorage.setItem('dark','0') ; 

document.querySelectorAll('.dp').forEach(element => {
 element.style.backgroundColor='rgba(132, 0, 255, 1)';
 
});
document.querySelectorAll('.black').forEach(element2 => {
 element2.style.backgroundColor='rgba(255, 255, 255, 1)';
 
});
document.querySelectorAll('.black').forEach(element2 => {
 element2.style.backgroundColor='rgba(255, 255, 255, 1)';
 
});
document.querySelectorAll('.modern').forEach(myelement => {
myelement.style.backgroundColor='rgba(255, 255, 255, 1)';
myelement.style.color='rgba(0, 0, 0, 1)';
 
});
document.querySelectorAll('.modern2').forEach(myelement => {
myelement.style.backgroundColor='rgba(176, 176, 176, 1)';
myelement.style.color='rgba(0, 0, 0, 1)';
 
});
document.querySelectorAll('.white').forEach(myelement => {

myelement.style.color='rgba(0, 0, 0, 1)';
 
});
button.innerText='الوضع المظلم';
}

}
console.log( localStorage.getItem('dark') );
if(localStorage.getItem('dark')=='1'){
document.querySelectorAll('.dp').forEach(element => {
 element.style.backgroundColor='rgb(61, 1, 139)';
 
});
document.querySelectorAll('.black').forEach(element2 => {
 element2.style.backgroundColor='rgba(0, 0, 0, 1)';
 
});
document.querySelectorAll('.modern').forEach(myelement => {
myelement.style.backgroundColor='rgba(31, 0, 65, 1)';
myelement.style.color='rgba(255, 255, 255, 1)';
 
});
document.querySelectorAll('.modern2').forEach(myelement => {
myelement.style.backgroundColor='rgba(31, 0, 65, 1)';
myelement.style.color='rgba(255, 255, 255, 1)';
 
});
document.querySelectorAll('.white').forEach(myelement => {

myelement.style.color='rgba(255, 255, 255, 1)';
 
});
button.innerText='الوضع المشرق';
}

else{
      localStorage.setItem('dark','0') ; 

document.querySelectorAll('.dp').forEach(element => {
 element.style.backgroundColor='rgba(132, 0, 255, 1)';
 
});
document.querySelectorAll('.black').forEach(element2 => {
 element2.style.backgroundColor='rgba(255, 255, 255, 1)';
 
});
document.querySelectorAll('.black').forEach(element2 => {
 element2.style.backgroundColor='rgba(255, 255, 255, 1)';
 
});
document.querySelectorAll('.modern').forEach(myelement => {
myelement.style.backgroundColor='rgba(255, 255, 255, 1)';
myelement.style.color='rgba(0, 0, 0, 1)';
 
});
document.querySelectorAll('.modern2').forEach(myelement => {
myelement.style.backgroundColor='rgba(184, 183, 185, 1)';
myelement.style.color='rgba(0, 0, 0, 1)';
 
});
document.querySelectorAll('.white').forEach(myelement => {

myelement.style.color='rgba(0, 0, 0, 1)';
 
});
button.innerText='الوضع المظلم';
}
