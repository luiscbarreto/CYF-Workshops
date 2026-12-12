//increments the number in a node's text
import { header } from "./header.js";
import { createMain } from "./main.js";

function increment(node) {
  let current = node.textContent;
  node.textContent = Number(current) + 1;
}

function decrement(node) {
  let current = node.textContent;
  node.textContent = Number(current) - 1;
}

export function App() {
  const body = document.createElement("body");
  const main = createMain();
  body.appendChild(main);
  body.appendChild(header);

  const counter = body.querySelector("#counter");
  const decrementButton = body.querySelector("#decrement");

  const button = body.querySelector("#increment");

  button.addEventListener("click", () => {
    increment(counter);
  });

  decrementButton.addEventListener("click", () => {
    decrement(counter);
  });

  return body;
}
