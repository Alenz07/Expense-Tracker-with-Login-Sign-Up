console.log("this is working")
window.onload = posting
async function posting(event) {
    event.preventDefault()
    obj = {
        amountSpend:  document.querySelector("#amountSpend").value,
        where: document.querySelector("#where").value,
        description: document.querySelector("#description").value
    }
    try { await axios.post("http://localhost:2000/expense", obj)
        console.log("yes sent")
        receive()
    } catch (error) {
        console.log(error)
        
    }
    
}
let list  = document.createElement("ul")   
async function receive(){
    try {
        const response = await axios.get("http://localhost:2000/expense")
        console.log("data is received")
        data  = response.data

        list.innerHTML = data.map(item => 
           ` <li> Amount Spend: ${item.amountSpend} Where ${item.where} description: ${item.description}  </li> <button id="${item.id}" class="buttons">Delete</button>`
        )
        document.body.appendChild(list)
        const deleted = document.querySelectorAll(".buttons")
        deleted.forEach(item=>{item.addEventListener("click",delete_element)})
        console.log(list)
    } catch (error) {
        console.log(error)
    }
}
 delete_element =async(event)=>{
    try {
        const currId = event.target.getAttribute("id")
        console.log(currId)
        await axios.delete(`http://localhost:2000/expense/users/${currId}`)
        receive()
    } catch (error) {
       console.log(error)
    }
}