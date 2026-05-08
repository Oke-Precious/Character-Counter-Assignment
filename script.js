// alert("i am working")
const textInput = document.getElementById("textInput");
const charCount = document.getElementById("charCount");

const countCharacter = () => {
    charCount.innerHTML = textInput.value.length;
}