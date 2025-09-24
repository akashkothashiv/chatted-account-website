let h = document.getElementById("head");
h.textContent="hai";
h.classList.add("h1");
document.body.appendChild(h);

let c = document.createElement("p");
c.textContent="Good morning";
document.body.appendChild(c);

let b = document.createElement("button");
b.textContent="click";
b.classList.add("btn", "btn-primary","btn11");
document.body.appendChild(b);

