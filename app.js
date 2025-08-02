
function randomColorGen() {
    const hex = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i <= 5; i++) {
        let j = Math.floor(Math.random() * 16);
        color += hex[j];
    }
    return color;
}

document.getElementsByClassName('container')[0].addEventListener('click', function (e) {
    if (e.target.classList.contains('color-pelette')) {
        const genColor = randomColorGen();
        e.target.style.backgroundColor = genColor;
        console.log(genColor);
    }
});


