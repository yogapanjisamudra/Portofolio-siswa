function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;
  const profile = document.getElementById("profile");
  const loginBox = document.querySelector(".login");

  if (user === "" || pass === "") {
    alert("Username dan password harus diisi");
  } else if (user === "yoga" && pass === "12345") {
    alert("Login berhasil");
    profile.style.display = "flex";
    loginBox.style.display = "none";
  } else {
    alert("Username atau password salah");
  }
}

function hubungi() {
  alert("Silakan hubungi saya melalui media sosial");
}

function terimakasih() {
  alert("Terima kasih sudah mengunjungi portofolio saya");
}


