let url = "https://696a3f9d3a2b2151f84786a4.mockapi.io/products";

fetch(url)
  // Chuyển dữ liệu từ json sang object
  .then((res) => res.json())
  // Chuyển dữ liệu ra giao diện
  .then((data) => {
    const productGrid = document.querySelector(".container");
    data.forEach((product) => {
      const productCard = `  <div class="movie">
                                <a href="#">
                                  <img src="./IMG/${product.image}" alt="${product.title}"
                                </a>
                                <div class="movie-info">
                                    <h3>${product.title}</h3>
                                    <p>Thể loại:${product.type}</p>
                                    <p>Đạo diễn:${product.author}</p>
                                    <p>Ngày phát hành:${product.publicationdate}</p>
                                    <button class="btn btn-primary" onclick="detailProduct(${product.id})">Xem chi tiết</button>
                                </div>
                            </div>`;
      productGrid.innerHTML += productCard;
      });
  })
  .catch((error) => console.error("Error fetching data:", error));

function detailProduct(productId) {
  fetch(`https://696a3f9d3a2b2151f84786a4.mockapi.io/products/${productId}`)
    .then((response) => response.json())
    .then((product) => {
      window.localStorage.setItem("product", JSON.stringify(product));
      window.location.href = "../detail.html";
    })
    .catch((error) => console.error("Error fetching product details:", error));
}
