/*
let counter=0;
function te(){
        counter++;
        document.querySelector('h1').innerHTML=counter;
        if(counter % 10 === 0){
            alert(`count is now ${counter}`)
        }
    }
document.addEventListener('DOMContentLoaded', function(){
   document.querySelector('button').onclick=te;
});*/
/*
document.addEventListener('DOMContentLoaded', function(){
  //  document.querySelector('form').onsubmit=function(){
        document.querySelector('button').onclick=function(){
        const name=document.querySelector('#name').value;
        alert(`Heelo, ${name}`);
    }

});*/

     document.addEventListener('DOMContentLoaded', function() {
        document.querySelectorAll('button').forEach(function(button) {
      // const name =document.querySelector('#name').value;
          button.onclick=function() {
            document.querySelector("#hello").style.color =button.dataset.color;
         }
        })
  //      console.log(document.querySelectorAll('button'));
    });
    /*
document.addEventListener('DOMContentLoaded', () => {
        document.querySelectorAll('button').forEach(button => {
          button.onclick=() => {
            document.querySelector("#hello").style.color =button.dataset.color;
         }
        });
 }); */
/*
 count = () => {
  counter++;
  document.querySelector('h1').innerHTML=counter;
  
  if(counter % 10 === 0){
    alert(`count is now ${counter}`)
  }

 }*/   
/*
document.addEventListener('DOMContentLoaded',function(){
    document.querySelectorAll('button').forEach(function(button){
        button.onclick=function(){
        document.querySelector("#hello").style.color=button.dataset.color;
    }
})

});*/
/*
 document.addEventListener('DOMContentLoaded', function() {
        document.querySelector('select').onchange=function() {
            document.querySelector("#hello").style.color =this.value;
        }
    });*/
    // **********TODOLIST*****
    /*
document.addEventListener('DOMContentLoaded', function() {
      const submit=  document.querySelector("#submit");
      const newTas=  document.querySelector("#task");
      
    submit.disable=true;

    newTas.onkeyup = () => {
        if(newTas.value.length > 0){
            submit.disable=false;
        }
        else{
            submit.disable=true;

        }
    }
    document.querySelector('form').onsubmit= () => {
        const task=newTas.value;

        const li = document.createElement('li');
        li.innerHTML =task;
        document.querySelector('#task').append(li);
      
       newTas.value= '';
       submit.disable=true;

       return false;
    }
});*/
 /* INTERVAL SSSSSSSSSSSS
let counter=0;
 function te(){
        counter++;
        document.querySelector('h1').innerHTML=counter;
 }
 document.addEventListener('DOMContentLoaded', function() {
    document.querySelector('button').onclick =te;

    setInterval(te,1000);
 });
 */
/* LOCAL STORAFE 
if (!localStorage.getItem('counter')) {
    localStorage.setItem('counter', 0);
}

function count() {
    let counter = localStorage.getItem('counter');

    counter++;
    document.querySelector('h1').innerHTML = counter;

    localStorage.setItem('counter', counter);
}

document.addEventListener('DOMContentLoaded', function() {
    document.querySelector('h1').innerHTML = localStorage.getItem('counter');
    document.querySelector('button').onclick = count;
});

*/
//  Currency Exchange
/*document.addEventListener('DOMContentLoaded', function() {
    fetch('https://open.er-api.com/v6/latest/USD')
    .then(response => response.json())
    .then(data => {
        console.log(data);
    });
});*/
/* عباره عن جمله طباعهه

document.addEventListener('DOMContentLoaded', function() {
    // Send a GET request to the URL
    fetch('https://open.er-api.com/v6/latest/USD')
    .then(response => response.json())
    .then(data => {
        const rate = data.rates.EUR;
        document.querySelector('body').innerHTML = `1 USD is equal to ${rate.toFixed(3)} EUR.`;
    });
});*/
//Currency Exchange
/*document.addEventListener('DOMContentLoaded', function() {
    document.querySelector('form').onsubmit = function() {
        fetch('https://open.er-api.com/v6/latest/USD')
        .then(response => response.json())
        .then(data => {
            const currency = document.querySelector('#currency').value.toUpperCase();
            const rate = data.rates[currency];

            if (rate !== undefined) {
                document.querySelector('#result').innerHTML = `1 USD is equal to ${rate.toFixed(3)} ${currency}.`;
            } else {
                // Display error on the screen
                document.querySelector('#result').innerHTML = 'Invalid Currency.';
            }
        })
        // Catch any errors and log them to the console
        .catch(error => {
            console.log('Error:', error);
        });

        // Prevent default submission
        return false;
    };
});*/
 /*
document.addEventListener('DOMContentLoaded',function(){
    document.querySelector('#add').onclick=function(){
        const num1=document.querySelector('#number1').value;
        const num2=document.querySelector('#number2').value;

        if(isNaN(num1) || isNaN(num2)  || num1=="" || num2 == "" ){
            document.querySelector("#result").innerHTML="please enter valid numvber!";
            document.querySelector("#result").style.color="red";
        }
        else{
            document.querySelector("#result").innerHTML="Addin Result:" + (Number(num1)+ Number(num2));
            document.querySelector("#result").style.color="green";
        };
    };
     document.querySelector('#subtrict').onclick=function(){
        const num1=document.querySelector('#number1').value;
        const num2=document.querySelector('#number2').value;

        if(isNaN(num1) || isNaN(num2)  || num1=="" || num2 == "" ){
            document.querySelector("#result").innerHTML="please enter valid numvber!";
            document.querySelector("#result").style.color="red";
        }
        else{
            document.querySelector("#result").innerHTML="subtrict Result:" + (Number(num1)- Number(num2));
            document.querySelector("#result").style.color="green";
        };
    };
    document.querySelector('#multibly').onclick=function(){
        const num1=document.querySelector('#number1').value;
        const num2=document.querySelector('#number2').value;

        if(isNaN(num1) || isNaN(num2)  || num1=="" || num2 == "" ){
            document.querySelector("#result").innerHTML="please enter valid numvber!";
            document.querySelector("#result").style.color="red";
        }
        else{
            document.querySelector("#result").innerHTML="multibly Result:" + (Number(num1) * Number(num2));
            document.querySelector("#result").style.color="green";
        };
    };


});*/
/* LLLLLLLLLAAAAAAAAAAAAAAAAPPPPPPPPPPPPP

document.addEventListener('DOMContentLoaded',function(){
  document.querySelector('#add').onclick= function(){
       const num1=document.querySelector('#num1').value;
       const num2=document.querySelector('#num2').value;
       if( isNaN(num1) || isNaN(num2) || num1 == "" || num2 == ""){
        document.querySelector('#result').innerHTML="plase enter valid number!";
        document.querySelector('#result').style.color="red";

    }
    else{
        document.querySelector('#result').innerHTML=(Number(num1) + Number(num2));
        document.querySelector('#result').style.color="green";
    };

};
     document.querySelector('#sub').onclick=function (){
        const num1=document.querySelector('#num1').value;
        const num2=document.querySelector('#num2').value;
      if( isNaN(num1) || isNaN(num2) || num1 == "" || num2 == ""){
        document.querySelector('#result').innerHTML="plase enter valid number!";
        document.querySelector('#result').style.color="red";}
        else{
            document.querySelector('#result').innerHTML=(Number(num1)-Number(num2));
            document.querySelector('#result').style.color="green";

        };
    };
      document.querySelector('#multiplu').onclick=function (){
        const num1=document.querySelector('#num1').value;
        const num2=document.querySelector('#num2').value;
       if( isNaN(num1) || isNaN(num2) || num1 == "" || num2 == ""){
        document.querySelector('#result').innerHTML="plase enter valid number!";
        document.querySelector('#result').style.color="red";}

        else{
             document.querySelector('#result').innerHTML=(Number(num1)*Number(num2));
             document.querySelector('#result').style.color="green";
        }
    };
});
*/