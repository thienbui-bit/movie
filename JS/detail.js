let product = JSON.parse(localStorage.getItem("product"));

const title = document.getElementById("title");
const image = document.getElementById("image");
const description = document.getElementById("description");
const type = document.getElementById("type");
const author = document.getElementById("author");
const publicationdate = document.getElementById("publicationdate");
const actor = document.getElementById("actor");
const trailer = document.getElementById("trailer");

title.innerHTML = product.title;
description.innerHTML = "Mô tả: "+ product.description;
type.innerHTML = "Thể loại: " + product.type;
author.innerHTML = "Đạo diễn: " + product.author;
publicationdate.innerHTML = "Ngày phát hành:  " + product.publicationdate;

trailer.src = "https://www.youtube.com/embed/" + product.trailer;
image.src = "./IMG/" + product.image;
