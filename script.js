
/* =================================
   1. Select important HTML elements
================================= */

const postInput = document.getElementById("postInput");
const publishPostBtn = document.getElementById("publishPostBtn");
const postsContainer = document.querySelector(".posts");

const themeToggle = document.getElementById("themeToggle");

const photoVideoBtn = document.getElementById("photoVideoBtn");
const feelingActivityBtn = document.getElementById("feelingActivityBtn");

const mediaInput = document.getElementById("mediaInput");
const mediaPreview = document.getElementById("mediaPreview");

const feelingSelection = document.querySelector(".feeling-selection");
const feelingSelect = document.getElementById("feelingSelect");


/* =================================
   2. Like functionality
================================= */

// Use event delegation for all Like buttons
postsContainer.addEventListener("click", function(event) {

    if (event.target.classList.contains("like-btn")) {

        const button = event.target;

        // Toggle the liked status
        button.classList.toggle("liked");

        // Update button text
        if (button.classList.contains("liked")) {

            button.textContent = "❤️ Liked";

        } else {

            button.textContent = "👍 Like";

        }

    }

});


/* =================================
   3. Comment functionality
================================= */

// Handle Comment button clicks
postsContainer.addEventListener("click", function(event) {

    if (event.target.classList.contains("comment-btn")) {

        const button = event.target;

        // Find the post containing the button
        const post = button.closest(".post-card");

        let commentBox = post.querySelector(".comment-box");

        if (commentBox) {

            // Show or hide existing comment box
            commentBox.classList.toggle("hidden");

        } else {

            // Create a comment box
            commentBox = document.createElement("div");

            commentBox.classList.add("comment-box");

            commentBox.innerHTML = `
                <input type="text" placeholder="Write a comment...">
                <button type="button" class="send-comment-btn">Send</button>
            `;

            post.appendChild(commentBox);

        }

    }

});


// Handle Send button clicks
postsContainer.addEventListener("click", function(event) {

    if (event.target.classList.contains("send-comment-btn")) {

        const button = event.target;

        const commentBox = button.closest(".comment-box");

        const input = commentBox.querySelector("input");

        const commentText = input.value.trim();

        if (commentText !== "") {

            // Create a comment paragraph
            const comment = document.createElement("p");

            comment.classList.add("user-comment");

            // Insert comment safely
            comment.textContent = commentText;

            commentBox.appendChild(comment);

            // Clear input
            input.value = "";

        }

    }

});


/* =================================
   4. Share functionality
================================= */

// Handle Share button clicks
postsContainer.addEventListener("click", async function(event) {

    if (event.target.classList.contains("share-btn")) {

        const button = event.target;

        const post = button.closest(".post-card");

        // Collect post text
        const postContent = post.querySelector(".post-content");

        let shareText = postContent ? postContent.textContent : "";

        // Include feeling/activity if available
        const feeling = post.querySelector(".post-feeling");

        if (feeling) {
            shareText += " " + feeling.textContent;
        }

        try {

            await navigator.clipboard.writeText(shareText);

            alert("Post copied successfully!");

        } catch (error) {

            alert("Sharing is not available in this browser context.");

        }

    }

});


/* =================================
   5. Photo / Video selection
================================= */

// Store the selected media URL
let selectedMediaURL = null;


// Open the computer's file selector
photoVideoBtn.addEventListener("click", function() {

    mediaInput.click();

});


// Handle selected file
mediaInput.addEventListener("change", function() {

    const file = mediaInput.files[0];

    if (!file) {
        return;
    }

    // Check whether the selected file is an image or video
    if (!file.type.startsWith("image/") &&
        !file.type.startsWith("video/")) {

        alert("Please select an image or video file.");

        mediaInput.value = "";

        return;

    }

    // Remove previous preview URL if replacing a file
    if (selectedMediaURL) {
        URL.revokeObjectURL(selectedMediaURL);
    }

    // Create a temporary URL for the selected file
    selectedMediaURL = URL.createObjectURL(file);

    // Clear previous preview
    mediaPreview.innerHTML = "";

    // Display image preview
    if (file.type.startsWith("image/")) {

        const image = document.createElement("img");

        image.src = selectedMediaURL;

        image.alt = "Selected post image";

        image.style.width = "100%";
        image.style.maxHeight = "300px";
        image.style.objectFit = "contain";

        mediaPreview.appendChild(image);

    }

    // Display video preview
    else if (file.type.startsWith("video/")) {

        const video = document.createElement("video");

        video.src = selectedMediaURL;

        video.controls = true;

        video.style.width = "100%";
        video.style.maxHeight = "300px";

        mediaPreview.appendChild(video);

    }

});


/* =================================
   6. Feeling / Activity selection
================================= */

// Show or hide the feeling selection
feelingActivityBtn.addEventListener("click", function() {

    if (feelingSelection.style.display === "block") {

        feelingSelection.style.display = "none";

    } else {

        feelingSelection.style.display = "block";

    }

});


/* =================================
   7. Create and publish a new post
================================= */

// Handle Post button click
publishPostBtn.addEventListener("click", function() {

    // Get entered text
    const postText = postInput.value.trim();

    // Get selected feeling
    const feeling = feelingSelect.value;

    // Check whether media is selected
    const hasMedia = selectedMediaURL !== null;

    // Check whether anything has been entered
    if (postText === "" && feeling === "" && !hasMedia) {

        alert("Please write something, select media, or choose a feeling!");

        return;

    }


    // Create a new post card
    const newPost = document.createElement("article");

    newPost.classList.add("post-card");


    // Create post header
    const postHeader = document.createElement("div");

    postHeader.classList.add("post-header");

    postHeader.innerHTML = `
        <div class="profile-circle">V</div>

        <div>
            <strong>Viswam</strong>
            <small>Just now</small>
        </div>
    `;

    newPost.appendChild(postHeader);


    // Add post text if available
    if (postText !== "") {

        const content = document.createElement("p");

        content.classList.add("post-content");

        content.textContent = postText;

        newPost.appendChild(content);

    }


    // Add feeling/activity if selected
    if (feeling !== "") {

        const feelingText = document.createElement("p");

        feelingText.classList.add("post-feeling");

        feelingText.textContent = feeling;

        newPost.appendChild(feelingText);

    }


    // Add selected image or video
    if (hasMedia) {

        const mediaContainer = document.createElement("div");

        mediaContainer.classList.add("post-image");

        // Determine whether the selected file is an image or video
        const file = mediaInput.files[0];

        if (file.type.startsWith("image/")) {

            const image = document.createElement("img");

            image.src = selectedMediaURL;

            image.alt = "Post image";

            mediaContainer.appendChild(image);

        } else {

            const video = document.createElement("video");

            video.src = selectedMediaURL;

            video.controls = true;

            video.style.width = "100%";

            mediaContainer.appendChild(video);

        }

        newPost.appendChild(mediaContainer);

        // Keep the URL active for the published post
        selectedMediaURL = null;

    }


    // Create post action buttons
    const postActions = document.createElement("div");

    postActions.classList.add("post-actions");

    postActions.innerHTML = `
        <button type="button" class="like-btn">👍 Like</button>
        <button type="button" class="comment-btn">💬 Comment</button>
        <button type="button" class="share-btn">↗ Share</button>
    `;

    newPost.appendChild(postActions);


    // Add the new post to the beginning of the feed
    postsContainer.prepend(newPost);


    // Clear the text input
    postInput.value = "";


    // Clear media selection and preview
    mediaInput.value = "";

    mediaPreview.innerHTML = "";


    // Clear feeling selection
    feelingSelect.value = "";

    feelingSelection.style.display = "none";


    // Show confirmation
    alert("Your post has been published!");

});


/* =================================
   8. Dark Mode functionality
================================= */

// Check whether a theme was previously saved
const savedTheme = localStorage.getItem("theme");


// Apply saved theme when page loads
if (savedTheme === "dark") {

    document.body.classList.add("dark-mode");

    themeToggle.textContent = "☀️ Light Mode";

} else {

    themeToggle.textContent = "🌙 Dark Mode";

}


// Handle theme button click
themeToggle.addEventListener("click", function() {

    // Toggle dark mode
    document.body.classList.toggle("dark-mode");


    // Check current theme
    if (document.body.classList.contains("dark-mode")) {

        // Save Dark Mode preference
        localStorage.setItem("theme", "dark");

        themeToggle.textContent = "☀️ Light Mode";

    } else {

        // Save Light Mode preference
        localStorage.setItem("theme", "light");

        themeToggle.textContent = "🌙 Dark Mode";

    }

});

