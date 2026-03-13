function recover() {
    let email = document.getElementById("email").value.trim();
    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();
    let phonenumber = document.getElementById("phonenumber").value.trim();
    let user = JSON.parse(localStorage.getItem("user"));

    if (user && email === user.email) {
        alert("Mật khẩu của bạn là: " + user.password);
    } else {
        alert("Email không tồn tại");
    }
}