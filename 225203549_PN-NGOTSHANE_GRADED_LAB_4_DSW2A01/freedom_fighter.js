// wait until page loads
window.onload = function () {

    // get all images inside #pics
    let images = document.querySelectorAll("#pics img");

    // get favorites area
    let favorites = document.getElementById("favorites");

    // get actions list
    let actions = document.getElementById("actions");

    // count how many images clicked
    let count = 0;

    // loop through each image
    images.forEach(function (img, index) {

        // when image is clicked
        img.addEventListener("click", function () {

            // increase count
            count++;

            // move image to favorites
            favorites.appendChild(img);

            // create new list item
            let li = document.createElement("li");

            // create text (NO innerHTML)
            let text = document.createTextNode(
                "Moved " + img.src + " to favourites"
            );

            // add text to list item
            li.appendChild(text);

            // add list item to actions list
            actions.appendChild(li);

            // show confirmation message
            alert("Image " + (index + 1) + " is selected as number " + count);

            // prevent clicking same image again
            img.style.pointerEvents = "none";

            // if all 6 images clicked
            if (count === 6) {
                alert("All images selected! Task completed.");
            }
        });

    });
};