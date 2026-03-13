let form = document.querySelector("form");

form.addEventListener("submit", (event) => {
  // Ngặn chặn hành động load mặc định của sever
  event.preventDefault();

  let username = document.getElementById("username").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value;
  let phone = document.getElementById("phone").value;


  let lowerCaseLetter = /[a-z]/g;
  let upperCaseLetter = /[A-Z]/g;
  let numbers = /[0-9]/g;

  if (username.length < 6) {
    alert("Username must be at least 6 characters");
  } else if (password.length < 8) {
    alert("Password must be at least 8 characters");
    // Kiểm tra password có kí tự viết thường không
  } else if (!password.match(lowerCaseLetter)) {
    alert("Password must  contain a lowercase letter");
    // Kiểm tra password có kí tự viết hoa không
  } else if (!password.match(upperCaseLetter)) {
    alert("Password must  contain a uppercase letter");
  } else if (!password.match(numbers)) {
    alert("Password must  contain a number or special character");
  } else {
    if (localStorage.getItem("users")) {
      // Chuyển từ json sang object
      let users = JSON.parse(localStorage.getItem("users"));
      users.push({
        email,
        password,
        username,
        phone
      });

      localStorage.setItem("users", JSON.stringify(users));
    } else {
      let mangUser = [];
      let user = {
        email,
        password,
        username,
        phone
      };
      mangUser.push(user);
      // Chuyển dữ liệu từ object thành json 
      let userJson = JSON.stringify(mangUser);
      localStorage.setItem("users", userJson);
    }
    alert("User created successfully, please login");
    location.href = "./login.html";
  }
}
);