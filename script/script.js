const h1Text = document.querySelector('h1');
const userInputText = document.querySelector('input');
const btnInputText = document.querySelector('button');
const textError = document.querySelector('#textError');

const applyTitle = () => {
    const text = userInputText.value.trim();
    if (text) {
        h1Text.textContent = text;
        userInputText.value = '';
        textError.textContent = '';
    } else {
        textError.textContent = 'Впишите текст';
    }
};

const previewTitle = () => {
    const text = userInputText.value.trim();
    if (text) {
        h1Text.textContent = text;
        textError.textContent = '';
    }
};

userInputText.addEventListener('input', previewTitle);

btnInputText.addEventListener('click', applyTitle);
userInputText.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
        applyTitle();
    }
});