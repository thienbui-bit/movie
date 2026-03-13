let userSession = JSON.parse(localStorage.getItem("userSession"));
// Kiểm tra xem người dung da dang nhap chua
if (userSession) {
  // lấy ra thẻ html
  let login = document.querySelector(".login-btn");
  // thay đối, hiển thị ra màn hình
  login.innerHTML = "Hello " + userSession.username;
} else {
  alert("Please login");
  location.href = "./login.html";
}

let url = "https://696a3f9d3a2b2151f84786a4.mockapi.io/products";

fetch(url)
  // Chuyển dữ liệu từ json sang object
  .then((res) => res.json())
  // Chuyển dữ liệu ra giao diện
  .then((data) => {
    const productGrid = document.querySelector(".movie-grid");
    const productLimit = data.slice(0, 4);
    productLimit.forEach((product) => {
      const productCard = `
                   <div class="movie">
                    <img src="./IMG/${product.image}" alt="Hai Phượng">
                    <h3>${product.title}</h3>
                    <p>${product.description}</p>
                  </div>
            `;
      productGrid.innerHTML += productCard;
    });
  })
  .catch((error) => console.error("Error fetching data:", error));
