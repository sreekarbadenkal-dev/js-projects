let inp = document.querySelector("input");
let strength = document.querySelector(".strengthValue");

inp.addEventListener("input", () => {
    let val = inp.value;

    let hasLetters = /[a-zA-Z]/.test(val);
    let hasNumbers = /[0-9]/.test(val);
    let hasSymbols = /[!@#$%^&*(),.?":{}|<>]/.test(val);

    if (hasLetters && hasNumbers && hasSymbols) {
        strength.style.width = "100%";
        strength.style.background = "green";
    } 
    else if (
        (hasLetters && hasNumbers) ||
        (hasLetters && hasSymbols) ||
        (hasNumbers && hasSymbols)
    ) {
        strength.style.width = "66%";
        strength.style.background ="orange"
    } 
    else if (hasLetters || hasNumbers || hasSymbols) {
        strength.style.width = "33%";
        strength.style.background = "red";
    }
    else if(val==""){
        strength.style.width = "0%";
    }
});
