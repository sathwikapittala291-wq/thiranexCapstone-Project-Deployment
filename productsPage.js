import {products}
from "../products.js";

export default function(){

return `
<h2>Products</h2>

<div class="grid">

${products.map(product=>`

<div class="card">
<h3>${product.name}</h3>
<p>₹${product.price}</p>
</div>

`).join("")}

</div>
`;
}