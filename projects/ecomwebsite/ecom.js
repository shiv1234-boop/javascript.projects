
   
   
     fetch('data.json')
    .then(res => res.json())
    .then(products => {
        const container = document.getElementById("cart");
            

        products.forEach(product => {

            const div = document.createElement("div");
            div.className = "item"
            div.innerHTML = `<img src="${product.img}">
        <h3>${product.name}</h3>
        <p> price:${product.price}</p>   

        <button class="btn1"  data-index="${index}">Add to cart</button>

        `;  
            container.appendChild(div)       

               
           

        });  
        


        let btn1 = document.querySelectorAll(".btn1")
        let countspan = document.getElementById("count")

        let count = 0;    
        
                  
        btn1.forEach(function (btns) {    

            btns.addEventListener("click", function () {  
                if(!btns.classList.contains("added")){ 
                count++
                countspan.textContent = count;
                btns.textContent="added"
                btns.classList.add("added")  


             const index = btns.getAttribute("data-index");   
             const productToAdd = products[index];    

          // Get old cart from localStorage or empty array
          let cartItems = JSON.parse(localStorage.getItem("cart")) || [];

          // Push current product
          cartItems.push(productToAdd);

          // Save back to localStorage
          localStorage.setItem("cart", JSON.stringify(cartItems));

                
               

                 


                
                }
            })

        })


                       
      let cartPage=document.getElementById("cartPage");
   cartPage.addEventListener("click", function(){
    window.location.href="cart.html";

    })





     


  })
        

    .catch(err => {
        document.getElementById("cart").textContent="error products";
        console.log(err)
    })


  







