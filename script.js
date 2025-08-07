const PASSWORD = "1234"; // Change password here if needed

function loadNotices() {
  const notices = JSON.parse(localStorage.getItem("notices")) || [];
  const tbody = document.getElementById("noticeBody");
  tbody.innerHTML = "";

  notices.forEach(notice => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${notice.datePosted}</td>
      <td>${notice.message}</td>
      <td>${notice.dateVenue}</td>
    `;
    tbody.appendChild(row);
  });
}

function toggleLogin() {
  const loginSection = document.getElementById("login-section");
  loginSection.style.display = loginSection.style.display === "none" ? "block" : "none";
}

function verifyPassword() {
  const input = document.getElementById("password").value;
  const msg = document.getElementById("login-msg");

  if (input === PASSWORD) {
    document.getElementById("login-section").style.display = "none";
    document.getElementById("admin-panel").style.display = "block";
    msg.textContent = "";
  } else {
    msg.textContent = "Incorrect password!";
  }
}

function addNotice() {
  const message = document.getElementById("message").value;
  const dateVenue = document.getElementById("dateVenue").value;

  if (!message || !dateVenue) {
    alert("Fill all fields!");
    return;
  }

  const notices = JSON.parse(localStorage.getItem("notices")) || [];
  const newNotice = {
    datePosted: new Date().toLocaleDateString(),
    message,
    dateVenue
  };

  notices.unshift(newNotice);
  localStorage.setItem("notices", JSON.stringify(notices));
  document.getElementById("admin-msg").textContent = "Notice added!";
  document.getElementById("message").value = "";
  document.getElementById("dateVenue").value = "";
  loadNotices();
}

function deleteNotices() {
  if (confirm("Are you sure you want to delete all notices?")) {
    localStorage.removeItem("notices");
    document.getElementById("admin-msg").textContent = "All notices deleted.";
    loadNotices();
  }
}

window.onload = loadNotices;
