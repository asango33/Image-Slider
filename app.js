
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');

const slider = document.querySelector('.slider');
const sliderList = slider.querySelector('.list');
const thumbnail = slider.querySelector('.thumbnail');

let isAnimating = false;

// Move the first thumbnail to the end
thumbnail.appendChild(thumbnail.querySelector('.item'));

// NEXT BUTTON
nextBtn.addEventListener('click', function () {
    moveSlider('next');
});

// PREVIOUS BUTTON
prevBtn.addEventListener('click', function () {
    moveSlider('prev');
});

// MOVE SLIDER
function moveSlider(direction) {

    if (isAnimating) return;

    isAnimating = true;

    const sliderItems = sliderList.querySelectorAll('.item');
    const thumbnailItems = thumbnail.querySelectorAll('.item');

    let animatedImage;

    if (direction === 'next') {

        // Move first main image to the end
        sliderList.appendChild(sliderItems[0]);

        // Move first thumbnail to the end
        thumbnail.appendChild(thumbnailItems[0]);

        slider.classList.remove('prev');
        slider.classList.add('next');

        animatedImage = sliderList.querySelector('.item:first-child img');

    } else {

        // Move last main image to the beginning
        sliderList.prepend(sliderItems[sliderItems.length - 1]);

        // Move last thumbnail to the beginning
        thumbnail.prepend(thumbnailItems[thumbnailItems.length - 1]);

        slider.classList.remove('next');
        slider.classList.add('prev');

        animatedImage = sliderList.querySelector('.item:nth-child(2) img');
    }

    // Wait for the correct image animation
    animatedImage.addEventListener('animationend', function () {

        slider.classList.remove('next', 'prev');

        isAnimating = false;

    }, { once: true });

}
