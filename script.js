const button = document.getElementById('bgButton');

button.addEventListener('click', function() {
    const colors = ['#f0f8ff', '#ffe4e1', '#fafad2', '#d8bfd8', '#add8e6'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.backgroundColor = randomColor;
});
const elements = document.querySelectorAll('.fade'); // select all elements with fade class

elements.forEach((el, index) => {
    setTimeout(() => {
        el.classList.add('show'); // add 'show' class to fade in
    }, index * 150); // 1 second delay between each element
});