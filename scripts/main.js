// Store a reference to the <h1> in a variable
//const myHeading = document.querySelector("h1");
// Update the text content of the <h1>
//myHeading.textContent = "Hello world!";

const myImage = document.querySelector("img");

myImage.addEventListener("click", () => {
    const mySrc = myImage.getAttribute("src");
    if (mySrc === "images/charlotte.jpg") {
        myImage.setAttribute("src", "images/charlotte2.jpg");
    } else {
        myImage.setAttribute("src", "images/charlotte.jpg");
    }
});

let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");

function setUserName() {
    const myName = prompt("Please enter your name.");
    if (!myName) {
        setUserName();
    } else {
        localStorage.setItem("name", myName);
        myHeading.textContent = `Hi, ${myName}`;
    }
}

const storedName = localStorage.getItem("name");
if (!storedName) {
    setUserName();
} else {
    myHeading.textContent = `Boo. Did i scare you ${storedName}`;
}

myButton.addEventListener("click", () => {
    setUserName();
});