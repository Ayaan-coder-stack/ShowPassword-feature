const passwordContainer = document.getElementById("password")
const cBoxEl = document.getElementById("cBox")

const showPassword = () => {
    if (!passwordContainer.value == "") {
        let password = passwordContainer.value
        if (cBoxEl.checked == true) {
            passwordContainer.type = "text"
            passwordContainer.value == password
        } else {
            passwordContainer.type = "password"
        }
    }
}

