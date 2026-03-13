let userSession = JSON.parse(localStorage.getItem("userSession"));
// Kiểm tra xem người dung da dang nhap chua
if (userSession) {
  let username = document.querySelector(".full-name");
  let email = document.querySelector(".email");
  let phone = document.querySelector(".phone");
  let address = document.querySelector(".address");

  username.innerHTML = "Họ và tên: " +  userSession.username;
  email.innerHTML = "Email: " + userSession.email;
  phone.innerHTML = "SĐT: " + userSession.phone;

  if (userSession.address) {
    address.innerHTML = "Địa Chị: " + userSession.address;
  }else{
    address.innerHTML = "Địa Chỉ: Chưa cập nhật";
  }
  
  
}else{
  alert("Please login");
  location.href = "./login.html";
}