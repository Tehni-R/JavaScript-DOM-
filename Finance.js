var balance = 0;
 function addTransaction(type){
    var desc=document.getElementById('Discription').value 
    var amount=document.getElementById('Amount').value 
    amount= Number(amount);

    if(!desc || !amount) {
        alert('Please enter description and amount');
        return;
    }
    if(type == 'income'){
        balance += amount;
    }
    else if(type == 'expense'){
        balance -= amount;
    }

   var table=document.getElementById('table')
   var totalrow=document.getElementById('total')

   var row =document.createElement('tr')

   var desCell=document.createElement('td')
   desCell.textContent=desc;
   row.appendChild(desCell)

   var amoCell=document.createElement('td')
   amoCell.textContent=amount;
   row.appendChild(amoCell)

   var typeCell=document.createElement('td')
   typeCell.textContent=type;
   row.appendChild(typeCell);

  totalrow.parentNode.insertBefore(row,totalrow);
  document.getElementById('totalCell').textContent=balance;
  document.getElementById('Discription').value 
  document.getElementById('Amount').value 

 }

































// var total = 0;


// function addTransaction(type) {

//     var descInput = document.getElementById('Discription');
//     var amountInput = document.getElementById('Amount');

//     var description = descInput.value; 
//     var amount = parseFloat(amountInput.value); 


//     if (description === '' || isNaN(amount)) {
//         alert("Please enter both a description and a number for amount.");
//         return; 
//     }

  
//     var table = document.getElementById('table');

   
//     var row = document.createElement('tr');

  
//     var descCell = document.createElement('td');
//     descCell.innerText = description;
//     row.appendChild(descCell); 


//     var amountCell = document.createElement('td');
//     amountCell.innerText = amount.toFixed(2); 
//     row.appendChild(amountCell);

   
//     var typeCell = document.createElement('td');
//     typeCell.innerText = type;
//     row.appendChild(typeCell);

   
//     if (type === 'income') {
//         total = total + amount;
//     } else if (type === 'expence') { // using your spelling
//         total = total - amount;
//     }

 
//     var totalCell = document.createElement('td');
//     totalCell.innerText = total.toFixed(2);
//     row.appendChild(totalCell);

  
//     table.appendChild(row);

  
//     descInput.value = '';
//     amountInput.value = '';
// }
