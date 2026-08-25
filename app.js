
const KEY='roxAcademyDataV1';
const defaults={
 students:[
  {id:'S001',name:'Demo Student',age:12,belt:'Green Belt',phone:'',className:'Monday 5 PM',email:'',notes:'',active:true},
 ],
 attendance:[],
 classes:[
  {id:'C001',name:'Monday Evening',day:'Monday',time:'5:00 PM',coach:'ROX Coach',location:'Academy'},
  {id:'C002',name:'Wednesday Evening',day:'Wednesday',time:'5:00 PM',coach:'ROX Coach',location:'Academy'}
 ],
 notices:[{id:'N001',title:'Welcome to ROX Student App',body:'Train hard, stay consistent and achieve your goals.',date:new Date().toLocaleDateString()}]
};
function load(){try{return JSON.parse(localStorage.getItem(KEY))||structuredClone(defaults)}catch(e){return structuredClone(defaults)}}
function save(d){localStorage.setItem(KEY,JSON.stringify(d))}
function esc(s){return String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]))}
function id(p){return p+Date.now().toString(36)+Math.random().toString(36).slice(2,6)}
function nav(active){
 const items=[['index.html','⌂','Home'],['classes.html','▦','Classes'],['attendance.html','✓','Attendance'],['updates.html','🔔','Updates'],['profile.html','👤','Profile']];
 return `<div class="nav">${items.map(x=>`<a class="${active===x[2].toLowerCase()?'active':''}" href="${x[0]}"><span>${x[1]}</span>${x[2]}</a>`).join('')}</div>`
}
function header(sub='STUDENT APP'){return `<header class="top"><div class="brand">ROX TAEKWONDO ACADEMY</div><div class="sub">${sub}</div></header>`}
function selectedStudent(d){return d.students.find(s=>s.id===localStorage.getItem('roxSelectedStudent'))||d.students[0]}
