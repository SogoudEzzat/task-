
let newElement = document.createElement("div");
document.body.appendChild(newElement);
newElement.setAttribute("class","deom");

let hedder1 = document.createElement("div");
hedder1.setAttribute("class","do");
newElement.appendChild(hedder1);

let text1 = document.createTextNode("🍩 Donuts are one of the most popular sweets around the world. They are made from soft dough that is fried or baked, then topped with sugar, chocolate, caramel, or colorful sprinkles. There are two main types: The classic ring-shaped donut with a hole in the middle. The filled donut, stuffed with cream, jam, or chocolate. Donuts are loved because they are light, sweet, and easy to enjoy anytime — with coffee in the morning, as a quick snack, or as a dessert after a meal. You can also make them at home with different flavors and toppings.");
hedder1.appendChild(text1);

let img1 = document.createElement("img");
img1.src = "imge1.jpeg";
img1.width = 200;
img1.alt = "وصف للصورة";
hedder1.appendChild(img1);


// البلوك الثاني (الصورة يسار - النص يمين)
let hedder2 = document.createElement("div");
hedder2.setAttribute("class","do reverse");
newElement.appendChild(hedder2);

let text2 = document.createTextNode("☕ Coffee is one of the most loved drinks worldwide. It comes from roasted coffee beans and can be prepared in many ways like espresso, cappuccino, or latte. Coffee is popular for its rich taste and energy boost. Many people enjoy it in the morning to start their day or during gatherings with friends.");
hedder2.appendChild(text2);

let img2 = document.createElement("img");
img2.src = "imge2.jpeg";
img2.width = 200;
img2.alt = "وصف للصورة";
hedder2.appendChild(img2);
let footer = document.createElement("footer");
footer.innerHTML = `
  <p>© 2025 Donuts & Coffee. جميع الحقوق محفوظة.</p>
  <p>
    <a href="#">faecbook</a> |
    <a href="#">whatapp</a> |
    <a href="#"> instagram</a>
  </p>
`;
document.body.appendChild(footer);
