document.addEventListener('DOMContentLoaded', () => {
  // Parse JSON data for users and stocks
  const stocksData = JSON.parse(stockContent);
  const userData = JSON.parse(userContent);

  // Generate the user list and handle the user clicks
  generateUserList(userData, stocksData);

  // Event listener for the save button to update user information
  const saveButton = document.querySelector('#save');
  saveButton.addEventListener('click', (e) => {
    e.preventDefault();
    const userId = document.querySelector('#userID').value;
    const firstName = document.querySelector('#firstname').value;
    const lastName = document.querySelector('#lastname').value;
    const address = document.querySelector('#address').value;
    const city = document.querySelector('#city').value;
    const email = document.querySelector('#email').value;

    for (let i = 0; i < userData.length; i++) {
      if (userData[i].id == userId) {
        userData[i].user.firstname = firstName;
        userData[i].user.lastname = lastName;
        userData[i].user.address = address;
        userData[i].user.city = city;
        userData[i].user.email = email;
        generateUserList(userData, stocksData); // Re-render the updated user list
        break;
      }
    }
  });

  // Event listener for the delete button to remove the user
  const deleteButton = document.querySelector('#delete');
  deleteButton.addEventListener('click', (e) => {
    e.preventDefault();
    const userId = document.querySelector('#userID').value;
    const userIndex = userData.findIndex(user => user.id == userId);
    userData.splice(userIndex, 1); // Remove the user from the data
    generateUserList(userData, stocksData); // Re-render the updated user list
    clearForm(); // Clear the form after deleting the user
  });
});

// Generate the user list
function generateUserList(users, stocks) {
  const userList = document.querySelector('.user-list');
  userList.innerHTML = ''; // Clear the list before re-rendering

  users.map(({ user, id }) => {
    const listItem = document.createElement('li');
    listItem.innerText = `${user.lastname}, ${user.firstname}`;
    listItem.setAttribute('id', id);
    userList.appendChild(listItem);
  });

  // Add event listener to handle user selection
  userList.addEventListener('click', (event) => handleUserListClick(event, users, stocks));
}

// Handle user click and populate the form
function handleUserListClick(event, users, stocks) {
  const userId = event.target.id;
  const user = users.find(user => user.id == userId);
  populateForm(user);
  renderPortfolio(user, stocks);
}

// Populate the form with user data
function populateForm(data) {
  const { user, id } = data;
  document.querySelector('#userID').value = id;
  document.querySelector('#firstname').value = user.firstname;
  document.querySelector('#lastname').value = user.lastname;
  document.querySelector('#address').value = user.address;
  document.querySelector('#city').value = user.city;
  document.querySelector('#email').value = user.email;
}

// Render the user's portfolio
function renderPortfolio(user, stocks) {
  const portfolioDetails = document.querySelector('.portfolio-list');
  portfolioDetails.innerHTML = ''; // Clear previous portfolio details

  const { portfolio } = user;
  portfolio.map(({ symbol, owned }) => {
    const symbolEl = document.createElement('p');
    const sharesEl = document.createElement('p');
    const actionEl = document.createElement('button');

    symbolEl.innerText = symbol;
    sharesEl.innerText = owned;
    actionEl.innerText = 'View';
    actionEl.setAttribute('id', symbol);
    portfolioDetails.appendChild(symbolEl);
    portfolioDetails.appendChild(sharesEl);
    portfolioDetails.appendChild(actionEl);
  });

  // Add event listener to view stock details when clicking "View" button
  portfolioDetails.addEventListener('click', (event) => {
    if (event.target.tagName === 'BUTTON') {
      viewStock(event.target.id, stocks);
    }
  });
}

// View stock details for the selected stock
function viewStock(symbol, stocks) {
  const stockArea = document.querySelector('.stock-form');
  if (stockArea) {
    const stock = stocks.find(s => s.symbol === symbol);

    document.querySelector('#stockName').textContent = stock.name;
    document.querySelector('#stockSector').textContent = stock.sector;
    document.querySelector('#stockIndustry').textContent = stock.subIndustry;
    document.querySelector('#stockAddress').textContent = stock.address;
    document.querySelector('#logo').src = `logos/${symbol}.svg`;
  }
}

// Clear the form after deleting the user
function clearForm() {
  document.querySelector('#userID').value = '';
  document.querySelector('#firstname').value = '';
  document.querySelector('#lastname').value = '';
  document.querySelector('#address').value = '';
  document.querySelector('#city').value = '';
  document.querySelector('#email').value = '';
}
