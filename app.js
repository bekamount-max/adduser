let btn = document.querySelector('.btn')
let ol = document.getElementById('ol')
let al = document.getElementById('al')
let err = document.getElementById('err')
let list = document.querySelector('.list')
let editForm = document.getElementById('editForm')
let editName = document.getElementById('editName')
let editAge = document.getElementById('editAge')
let n = document.getElementById('n')
let edit = document.getElementById('edit')
let err2 = document.getElementById('err2')







  let data = JSON.parse(localStorage.getItem('list')) ? JSON.parse(localStorage.getItem('list')) :[] ;
    



    addUser()
function addUser(){


      list.textContent = ''
      localStorage.setItem('list', JSON.stringify(data))
    data.forEach((item, index)=>{
       list.innerHTML +=`
      <li>  
      <h4> ismi:${item.ism}</h4>
      <h4> yoshi:${item.yoshi}</h4>  
      <div class="di">
                 <span>${item.vaqt}</span>
                 <span><i class="fa-solid fa-pen" onclick=(editIteam(${index}))></i></span>
                 <span><i class="fa-solid fa-trash" onclick=(deleteIteam(${index}))></i></span>
                 </div>
 
     </li>
                 
     `
    })
}


function editIteam(i){
editForm.classList.remove('hidden')
 n.classList.remove('hidden')
editId = i


}






  edit.addEventListener('click', (e)=>{

   
    n.classList.add('hidden')
   
    e.preventDefault()
    
     let vaqt = new Date()


  let hours = vaqt.getHours() <10 ? '0' + vaqt.getHours() :vaqt.getHours()
let minut = vaqt.getMinutes() <10 ? '0' + vaqt.getMinutes() :vaqt.getMinutes()
let second = vaqt.getSeconds() <10 ? '0' + vaqt.getSeconds() :vaqt.getSeconds()

let time =`${hours} : ${minut} : ${second} `

  let edval= editName.value
  
  let edva2= editAge.value

  
  if(edval.length == 0){

  err2.textContent = 'Error...'
  n.classList.remove('hidden')
   

  setTimeout(()=>{
      err2.textContent = ''
  }, 2500)

  }else{
    editForm.classList.add('hidden')
    data.splice(editId, 1, {ism: edval, yoshi: edva2, vaqt: time })
   addUser()

  }


})
    


function deleteIteam(i){
  const filterIteam =data.filter((item, index)=>{
    return index != i
  })

  data = filterIteam

   addUser()
}

btn.addEventListener('click', ()=>{
  

      let vaqt = new Date()

  let hours = vaqt.getHours() <10 ? '0' + vaqt.getHours() :vaqt.getHours()
let minut = vaqt.getMinutes() <10 ? '0' + vaqt.getMinutes() :vaqt.getMinutes()
let second = vaqt.getSeconds() <10 ? '0' + vaqt.getSeconds() :vaqt.getSeconds()


let time =`${hours} : ${minut} : ${second} `

let val =al.value
let val2 =ol.value

  if(val.length == 0){

  err.textContent = 'Error...'

  setTimeout(()=>{
      err.textContent = ''
  }, 2500)

  }else{
   data.push({ism: val, yoshi: val2,  vaqt :time })
  localStorage.setItem('list', val)

    addUser()

                                
}
})

