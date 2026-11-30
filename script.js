//your JS code here. If required.
document.getElementById("book-form").addEventListener("submit", function(e) {
  e.preventDefault(); // page reload rokne ke liye

  let title = document.getElementById("title").value.trim();
  let author = document.getElementById("author").value.trim();
  let isbn = document.getElementById("isbn").value.trim();

  if (title === "" || author === "" || isbn === "") {
    alert("Please fill all fields");
    return;
  }

  // Nayi row banao
  let row = document.createElement("tr");
  row.innerHTML = `
    <td>${title}</td>
    <td>${author}</td>
    <td>${isbn}</td>
    <td><button class="delete btn btn-danger btn-sm">Clear</button></td>
  `;

  document.getElementById("book-list").appendChild(row);

  // Inputs clear kar do
  document.getElementById("title").value = "";
  document.getElementById("author").value = "";
  document.getElementById("isbn").value = "";
});

// Delete button - Event Delegation
document.getElementById("book-list").addEventListener("click", function(e) {
  if (e.target.classList.contains("delete")) {
    e.target.parentElement.parentElement.remove();
  }
});