console.log("Yees connected")
authenticate =  async (event)=>{
event.preventDefault()
obj = {
    email: document.getElementById("email").value,
    password: document.querySelector("#password").value
}
try {
    console.log("yes function is working")
    await axios.post("http://localhost:2000/auth/login", obj)
    console.log(` data is sent ${obj.email}`)
    window.location.href = "expense.html"
} catch (error) {
alert(error.response.data)
}
} 