const btn = document.getElementById("generateButton");

const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";

const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const numberChars = "0123456789";

const symbolChars = "!@#$%^&*()_+-=[]{}|;:,.<>?";

const rangeValue = document.getElementById("password-length");

const passwordOutput = document.getElementById("password-output");
console.log(passwordOutput);


function generatePassword() {
  let data = [];
  let password = "";
  if (lowercase.checked) {
    data.push(...lowercaseChars);
  }
  if (uppercase.checked) {
    data.push(...uppercaseChars);
  }
  if (numbers.checked) {
    data.push(...numberChars);
  }
  if (symbols.checked) {
    data.push(...symbolChars);
  }
  if(data.length === 0){
    alert("Please select at least one character type.");
    return;
}
  for (let i = 0; i < rangeValue.value; i++) {
   password += data[Math.floor(Math.random() * data.length)];
  }
  passwordOutput.value = password;

  passwordOutput.select();
    document.execCommand("copy");
    btn.textContent = "kopiert!";
  setTimeout(() => {
    btn.textContent = "Generieren";
  },2000);
}

btn.addEventListener("click", generatePassword);
