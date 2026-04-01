function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;
    let message = document.getElementById("message");

    if (user === "admin" && pass === "123") {
        message.style.color = "green"
        message.textContent = "Login Berhasil";
    } else {
        message.style.color = "red"
        message.textContent = "Login Gagal";
    }
}
