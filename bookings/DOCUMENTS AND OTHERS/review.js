document.getElementById("reviewForm").addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("name").value;
    const bikeModel = document.getElementById("bikeModel").value;
    const reviewText = document.getElementById("reviewText").value;
    const rating = document.getElementById("rating").value;
    const reviewCard = document.createElement("div");
    reviewCard.classList.add("review-card");
    reviewCard.innerHTML = `
        <div class="review-user">${name}</div>
        <div class="review-bike">${bikeModel}</div>
        <div class="review-rating">${"⭐".repeat(rating)}</div>
        <p class="review-text">${reviewText.slice(0, 100)}...</p>
        <a href="#">Read Full Review</a>`;
    document.querySelector(".review-cards").appendChild(reviewCard);
    document.getElementById("reviewForm").reset();});
