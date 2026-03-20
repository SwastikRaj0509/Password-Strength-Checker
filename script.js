function checkStrength() {
    let password = document.getElementById("password").value;
    let strengthBar = document.getElementById("strengthBar");
    let strengthText = document.getElementById("strengthText");

    let strength = 0;

    if (password.length >= 6) strength++;
    if (password.match(/[A-Z]/)) strength++;
    if (password.match(/[0-9]/)) strength++;
    if (password.match(/[@$!%*?&]/)) strength++;

    let bar = "";

    if (strength === 0) {
        strengthText.innerText = "";
        strengthBar.innerHTML = "";
        return;
    }

    if (strength === 1) {
        bar = "<div style='width:25%; background:red'></div>";
        strengthText.innerText = "Weak";
    } 
    else if (strength === 2) {
        bar = "<div style='width:50%; background:orange'></div>";
        strengthText.innerText = "Medium";
    } 
    else if (strength === 3) {
        bar = "<div style='width:75%; background:yellow'></div>";
        strengthText.innerText = "Strong";
    } 
    else {
        bar = "<div style='width:100%; background:green'></div>";
        strengthText.innerText = "Very Strong";
    }

    strengthBar.innerHTML = bar;
}