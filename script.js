let list = document.querySelector('.list');

let addBtn = document.querySelector('#btnAdd');

let removeBtn = document.querySelector('#btnRemove');

let input = document.querySelector('#value');

let square = document.createElement('div');

let warning = document.createElement('div');

let form = document.querySelector('form');
let liColor = '#FFE8E8';

list.addEventListener('click',(event)=>{
   if(event.target.style.backgroundColor === 'rgb(255, 232, 232)') {
      event.target.style.backgroundColor = '';
      return;
   };
   event.target.style.backgroundColor = 'rgb(255, 232, 232)';
});

addBtn.addEventListener('click', add);
addBtn.addEventListener('submit',(event)=>{
   event.preventDefault();
   if(event.key === 'Enter') add(event);
});
function add(event) {
   if(!input.value) {
      warning.textContent = 'Введите пункт задачи, которую хотите доабвить в список';
      warning.style.color = '#BD0909';
      form.appendChild(warning);
      event.preventDefault();
      let timeout = null;
      if(!timeout){
      timeout = setTimeout(()=>{
         warning.textContent = '';
         timeout = null;
      },4500);
   };
      return;
   }

   let allNote = document.querySelectorAll('li');

   for(let note of allNote){
   if(new RegExp(`^${note.textContent.trim()}$`,'i').test(input.value.trim())) {
      warning.textContent = 'Данная задача уже была добавлена в список';
      warning.style.color = '#BD0909';
      form.appendChild(warning);
      event.preventDefault();
      let timeout = null;
      if(!timeout){
      timeout = setTimeout(()=>{
         warning.textContent = '';
         timeout = null;
      },4500);
   };
      return;
   }};

   let note = document.createElement('li');
   note.textContent = input.value.trim();
   list.appendChild(note);
   event.preventDefault();
   input.value = '';
};


removeBtn.addEventListener('click',remove);
function remove() {
   let allNote = document.querySelectorAll('li');
   let exist = false;
   for(let note of allNote){
      if(note.style.backgroundColor === 'rgb(255, 232, 232)') {
         note.remove();
         exist = true;
      }
   };
   if(exist) return;

   warning.textContent = 'Нажмите на задачи, которые хотите удалить';
   warning.style.color = '#697891';
   form.appendChild(warning);
   event.preventDefault();
   let timeout = null;
      if(!timeout){
      timeout = setTimeout(()=>{
         warning.textContent = '';
         timeout = null;
      },4500);
   };
   return;
};