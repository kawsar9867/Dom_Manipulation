document.getElementById("btn").addEventListener("click", function updateText() {
  const textBox = document.getElementById("text-box");
  const newCmment = textBox.value;
  const commentContainer = document.getElementById("comment-container");

  const commentElement = document.createElement("p");
  commentElement.classList.add("pera");
  commentElement.innerText = newCmment;
  commentContainer.appendChild(commentElement);
  textBox.value = "";
});

document
  .getElementById("btn-1")
  .addEventListener("mouseenter", function newBtn() {
    console.log("Someone Enter the btn area!");
  });

document
  .getElementById("btn-2")
  .addEventListener("mousemove", function newBtn1() {
    console.log("Someone moveing here!");
  });

document
  .getElementById("btn-3")
  .addEventListener("mouseout", function newbtn2() {
    console.log("Someone left from the btn area!");
  });

document
  .getElementById("input-area")
  .addEventListener("focus", function focus1() {
    console.log("Someone selected the text field");
  });

document
  .getElementById("input-area2")
  .addEventListener("blur", function focus2() {
    console.log("User done with email!");
  });

document.getElementById("input-area-3").addEventListener('input', function (event){
  console.log(event.target.value);
})