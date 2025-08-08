
function show(){
  const sai = document.querySelector('.sidebar');
  sai.style.display='flex';
}
function off(){
  const kis = document.querySelector('.sidebar');
  kis.style.display='none';
}
function locationon(){
  const kis = document.querySelector('.cities');
  kis.style.display='block';
}
function allof(){
  const kis = document.querySelector('.cities');
  kis.style.display='none';
}
function hypeof(){
  const kis = document.querySelector('.type');
  kis.style.display='none';
}
function langon(){
  const kis = document.querySelector('.type');
  kis.style.display='block';
}
function updateLocation(city) {
  document.getElementById("location-text").innerText = city;
}
function updatelang(lang) {
  document.getElementById("lang-text").innerText = lang;
}
 




 