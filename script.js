const usersContainer = document.getElementById("users");
const searchInput = document.getElementById("search");

let allUsers = [];

// Fetch users from API
async function fetchUsers() {
  try {
    usersContainer.innerHTML =
      '<p class="loading">Loading users...</p>';

    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users"
    );

    if (!response.ok) {
      throw new Error("Failed to fetch users.");
    }

    const users = await response.json();

    allUsers = users;

    displayUsers(users);

  } catch (error) {
    usersContainer.innerHTML =
      `<p class="error">${error.message}</p>`;
  }
}

// Display users
function displayUsers(users) {
  usersContainer.innerHTML = "";

  if (users.length === 0) {
    usersContainer.innerHTML =
      '<p class="no-results">No users found.</p>';
    return;
  }

  users.forEach(user => {
    const card = document.createElement("div");

    card.classList.add("card");

    card.innerHTML = `
      <h3>${user.name}</h3>
      <p><strong>Username:</strong> ${user.username}</p>
      <p><strong>Email:</strong> ${user.email}</p>
      <p><strong>Phone:</strong> ${user.phone}</p>
      <p><strong>Website:</strong> ${user.website}</p>
      <p><strong>Company:</strong> ${user.company.name}</p>
    `;

    usersContainer.appendChild(card);
  });
}

// Search functionality
searchInput.addEventListener("input", function () {

  const searchTerm = this.value.toLowerCase();

  const filteredUsers = allUsers.filter(user =>
    user.name.toLowerCase().includes(searchTerm) ||
    user.email.toLowerCase().includes(searchTerm) ||
    user.username.toLowerCase().includes(searchTerm)
  );

  displayUsers(filteredUsers);
});

// Initial fetch
fetchUsers();