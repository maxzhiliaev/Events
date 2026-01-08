const radios = document.querySelectorAll('input[name="color"]');
radios.forEach(radio => {
  radio.addEventListener('change', () => {
    document.body.style.backgroundColor = radio.value;
  });
});

const nameInput = document.getElementById('name-input');
const nameOutput = document.getElementById('name-output');

nameInput.addEventListener('input', () => {
    const value = nameInput.value.trim();
    nameOutput.textContent = value === '' ? 'незнайомець' : value;
});

nameOutput.addEventListener('blur', () =>{
    if (nameInput.value.trim() === ''){
        nameOutput.textContent = 'незнайомець';
    }
});
const validationInput = document.getElementById('validation-input');
validationInput.addEventListener('blur', () => {
    const expectedLength = parseInt(validationInput.getAttribute('data-length'), 10);
    const actualLength = validationInput.value.length;
    if (actualLength === expectedLength) {
        validationInput.classList.add('valid');
        validationInput.classList.remove('invalid');
    } else {
        validationInput.classList.add('invalid');
        validationInput.classList.remove('valid');
    }
});
const fontSizeControl = document.getElementById('font-size-control');
const text = document.getElementById('text');
fontSizeControl.addEventListener('input', () =>{
    const fontSize = fontSizeControl.value + 'px';
    text.style.fontSize = fontSize;
})