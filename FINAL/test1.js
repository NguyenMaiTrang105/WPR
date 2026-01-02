async function product() {
  try {
    const response = await fetch("http://localhost:3000/products");
    const products = await response.json();
    const productList = document.getElementById("productList");
    productList.innerHTML = "";
    products.forEach((product) => {
      productList.innerHTML += renderProduct(product);
    });
  } catch (err) {
    console.err("Error fetching products", err);
    document.getElementById("productList").innerHTML =
      "<p>Error loading products</p>";
  }
}
function renderProduct(product) {
  return `<div class = "product">
  <h2> ${product.product_name}</h2>
  <p>Price: $${product.price}</p>
  <p> Manufacturer:${product.manufacturer}</p>
  </div>`;
}
