const inputEl = document.getElementById("text-input")
const checkBtn = document.getElementById("check-btn")
const result = document.getElementById("result")

checkBtn.addEventListener("click", () => {
    if (inputEl.value === "") {
        alert("Please input a value")

        return
    }
    
    if (isPalindrome(inputEl.value)) {
        result.textContent = `${inputEl.value} is a palindrome`
    } else {
        result.textContent = `${inputEl.value} is not a palindrome`
    }

    inputEl.value = ""
})

const nonAlphaNumRegex = /[^a-zA-Z0-9]/g
function isPalindrome(str) {
    const cleaned = str.replace(nonAlphaNumRegex, "").toLowerCase();
    let inverted = cleaned.split("").reverse().join("")
    
    return cleaned === inverted
}

