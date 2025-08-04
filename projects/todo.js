let inputs=document.querySelector("#inp")
let text=document.querySelector(".text")
let aa=document.querySelector(".a")

  let add=document.querySelector(".add").addEventListener("click",function(){

    if(inputs.value==""){
        alert("please enter data")
        
    }
    else{
        let newELE=document.createElement("ul");
        newELE.innerHTML=`${inputs.value}  <i class="fa fa-trash"><i/>`;
        text.appendChild(newELE);
        inputs.value="";
        newELE.querySelector("i").addEventListener("click", remove);  
        function remove(){
            newELE.remove();
        }    


    }
  })