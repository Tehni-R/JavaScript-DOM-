
function additem(){
    var inputvalue=document.getElementById('input').value
    var ulElement=document.getElementById('list')
    var liElement=document.createElement('li')
    var editbtn ='<button onclick="editbtn(event)">EDIT</button>'
    var deletebtn ='<button onclick="deletebtn(event)">DELETE</button>'

    liElement.innerHTML = '<span>' +inputvalue+ '</span>' + editbtn + deletebtn
     ulElement.append(liElement)
     cls()
 }
 function cls(){
   var input= document.getElementById('input')
    input.value="";
 }
 function deletebtn(event){
     console.log(event)
     var liElement= event.target.parentElement
     liElement.remove()
}
 var itemElement =''

 function editbtn(event){
     // console.log(event)
    var inputvalue=document.getElementById('input') 
    itemElement=event.target.previousSibling
    inputvalue.value=itemElement.innerHTML

    var addbtn=document.getElementById('addbtn')
    addbtn.className='hide'
    var upbtn=document.getElementById('upbtn')
    upbtn.className=''
 }


function updateitem(){
   var inputvalue=document.getElementById('input')
itemElement.innerHTML =inputvalue.value

    var addbtn=document.getElementById('addbtn')
   addbtn.className=''
   var upbtn=document.getElementById('upbtn')
    upbtn.className='hide'
 
cls()
}