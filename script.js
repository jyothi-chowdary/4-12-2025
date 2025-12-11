// 1. Print Pi value
document.getElementById("piValue").innerHTML =
    "Pi value = " + Math.PI;

// 2. Min value
document.getElementById("minValue").innerHTML =
    "Min value = " + Math.min(2, 4, 6, 8, 10);

// 3. Max value
document.getElementById("maxValue").innerHTML =
    "Max value = " + Math.max(2, 4, 6, 8, 10);

// 4. Generate Random OTP (4 digits)
let otp = Math.floor(1000 + Math.random() * 9000);
document.getElementById("otpValue").innerHTML =
    "Random OTP = " + otp;

// 5. Print Current Time (h:m:s)
function showTime() {
    let now = new Date();
    let hr = now.getHours();
    let min = now.getMinutes();
    let sec = now.getSeconds();

    document.getElementById("timeValue").innerHTML =
        Current Time = ${hr}:${min}:${sec};
}
showTime();
setInterval(showTime, 1000);

// 6. On Focus (blue) and On Blur (red)
let inputBox = document.getElementById("myInput");

inputBox.onfocus = function () {
    inputBox.style.background = "lightblue";
}

inputBox.onblur = function () {
    inputBox.style.background = "lightcoral";
}