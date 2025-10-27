function applyColor() {
    const colorInput = document.getElementById('colorInput');
    const container = document.querySelector('.container');
    const color = colorInput.value.trim();

    if (color) {
        container.style.backgroundColor = color;
    }
}