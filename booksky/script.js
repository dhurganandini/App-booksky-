document.addEventListener("DOMContentLoaded", function() {
    // Get elements
    var popupOverlay = document.querySelector(".popup-overlay");
    var popupBox = document.querySelector(".popup-box");
    var addPopupButton = document.getElementById("add-popup-button");
    var cancelPopup = document.getElementById("cancel-popup");
    var addBookButton = document.getElementById("add-book");
    var container = document.querySelector(".container");

    // Show popup when + button clicked
    addPopupButton.addEventListener("click", function() {
        popupOverlay.style.display = "block";
        popupBox.style.display = "block";
    });

    // Hide popup when cancel clicked
    cancelPopup.addEventListener("click", function(event) {
        event.preventDefault();
        popupOverlay.style.display = "none";
        popupBox.style.display = "none";
    });

    // Add book to list when "ADD" clicked
    addBookButton.addEventListener("click", function(event) {
        event.preventDefault();

        // Get input values
        var title = document.getElementById("book-title-input").value.trim();
        var author = document.getElementById("book-author-input").value.trim();
        var description = document.getElementById("book-description-input").value.trim();

        // Validate inputs
        if (title === "" || author === "" || description === "") {
            alert("Please fill all fields!");
            return;
        }

        // Create book container
        var bookDiv = document.createElement("div");
        bookDiv.classList.add("book-container");

        // Add content
        bookDiv.innerHTML = `
            <h2>${title}</h2>
            <h5>${author}</h5>
            <p>${description}</p>
            <button class="delete-btn">Delete</button>
        `;

        // Add delete functionality
        bookDiv.querySelector(".delete-btn").addEventListener("click", function() {
            bookDiv.remove();
        });

        // Add new book to main container
        container.appendChild(bookDiv);

        // Hide popup and reset form
        popupOverlay.style.display = "none";
        popupBox.style.display = "none";
        document.querySelector("form").reset();
    });
});

