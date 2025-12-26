let bookmarkForm = document.getElementById("bookmarkForm");
let siteNameInput = document.getElementById("siteNameInput");
let siteUrlInput = document.getElementById("siteUrlInput");
let siteNameErrMsg = document.getElementById("siteNameErrMsg");
let siteUrlErrMsg = document.getElementById("siteUrlErrMsg");
let bookmarksList = document.getElementById("bookmarksList");

// Validate site name input on change
siteNameInput.addEventListener("input", function() {
    if (siteNameInput.value.trim() === "") {
        siteNameErrMsg.textContent = "Required*";
        siteNameErrMsg.style.color = "#dc3545";
    } else {
        siteNameErrMsg.textContent = "";
    }
});

// Validate site URL input on change
siteUrlInput.addEventListener("change", function() {
    if (siteUrlInput.value.trim() === "") {
        siteUrlErrMsg.textContent = "Required*";
        siteUrlErrMsg.style.color = "#dc3545";
    } else {
        siteUrlErrMsg.textContent = "";
    }
});

// Handle form submission
bookmarkForm.addEventListener("submit", function(event) {
    event.preventDefault(); // Prevent form refresh

    let siteName = siteNameInput.value.trim();
    let siteUrl = siteUrlInput.value.trim();
    let isValid = true;

    // Validate site name
    if (siteName === "") {
        siteNameErrMsg.textContent = "Required*";
        siteNameErrMsg.style.color = "#dc3545";
        isValid = false;
    } else {
        siteNameErrMsg.textContent = "";
    }

    // Validate site URL
    if (siteUrl === "") {
        siteUrlErrMsg.textContent = "Required*";
        siteUrlErrMsg.style.color = "#dc3545";
        isValid = false;
    } else if (!siteUrl.startsWith("http://") && !siteUrl.startsWith("https://")) {
        siteUrlErrMsg.textContent = "Enter a valid URL (e.g., https://example.com)";
        siteUrlErrMsg.style.color = "#dc3545";
        isValid = false;
    } else {
        siteUrlErrMsg.textContent = "";
    }

    // ❗️ If only the site URL is provided but site name is empty, show error for site name
    if (siteUrl !== "" && siteName === "") {
        siteNameErrMsg.textContent = "Required*";
        siteNameErrMsg.style.color = "#dc3545";
        isValid = false;
    }

    // ❗️ If only the site name is provided but site URL is empty, show error for site URL
    if (siteName !== "" && siteUrl === "") {
        siteUrlErrMsg.textContent = "Required*";
        siteUrlErrMsg.style.color = "#dc3545";
        isValid = false;
    }

    // If validation fails, stop execution
    if (!isValid) {
        return;
    }

    // Create new list item
    let li = document.createElement("li");

    // Create anchor tag
    let anchor = document.createElement("a");
    anchor.href = siteUrl;
    anchor.textContent = siteName;
    anchor.target = "_blank"; // Open in new tab

    li.appendChild(anchor);
    bookmarksList.appendChild(li);

    // Clear input fields after adding bookmark
    bookmarkForm.reset();

    // Show success message
    alert("Bookmark Added Successfully!");
});