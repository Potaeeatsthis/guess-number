const guessButton = document.getElementById('guessButton');
const userInput = document.getElementById('userInput');
const statusMessage = document.getElementById('statusMessage');
const finalAnswer = document.getElementById('finalAnswer');
const progressContainer = document.getElementById('progress-container');
const progressBar = document.getElementById('progress-bar');
const thinkingImage = document.getElementById('thinking-image');
const successImage = document.getElementById('success-image');

guessButton.addEventListener('click', () => {
    const userValue = userInput.value;

    if (userValue === '') {
        statusMessage.textContent = 'You need to think of a number first, silly! >_<';
        return;
    }

    guessButton.disabled = true;
    statusMessage.textContent = '';
    finalAnswer.innerHTML = '';
    successImage.style.display = 'none';
    progressBar.style.width = '0%';
    progressContainer.style.display = 'block';
    thinkingImage.style.display = 'block';

    setTimeout(() => {
        statusMessage.textContent = 'Accessing your brainwaves...';
        progressBar.style.width = '25%';
    }, 1500);

    setTimeout(() => {
        statusMessage.textContent = 'Connecting signals from your brain via Bluetooth...';
        progressBar.style.width = '50%';
    }, 3000);

    setTimeout(() => {
        statusMessage.textContent = 'Hold on chill bbg im almost there...';
        progressBar.style.width = '75%';
    }, 4500);

    setTimeout(() => {
        statusMessage.textContent = 'Dang this is tuff UWU';
        progressBar.style.width = '95%';
    }, 6000);

    setTimeout(() => {
        thinkingImage.style.display = 'none';
        progressContainer.style.display = 'none';
        successImage.style.display = 'block';
        
        statusMessage.textContent = 'Haa I got it lil bro! I hope I got it right! UwU';
        finalAnswer.innerHTML = `The number you were thinking of is: <strong>${userValue}</strong>`;

        guessButton.disabled = false;
        userInput.value = '';
    }, 7500);
});