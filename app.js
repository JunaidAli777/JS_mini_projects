
function randomColorGen() {
    const hex = '0123456789ABCDEF';
    let color = '#';
    for (let i=0; i <= 5; i++){
     let  j = Math.floor(Math.random() * 16);
        color += hex[j];
    }
    return color;
}

document.querySelector('.color-pelette').addEventListener('click', function () {
    const genColor = randomColorGen();
    this.style.backgroundColor = genColor;
    console.log(genColor);
});


