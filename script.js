const btnYes = document.getElementById('yesOption');
const btnNo = document.getElementById('noOption');
const win = document.getElementById('result');
const home = document.getElementById('declaration');

btnYes.addEventListener('click',maybeYes)
btnNo.addEventListener('click',maybeNo)

function maybeYes() {
    home.classList.add('close');
    win.classList.remove('close');
}

number = 10
function maybeNo() {
    btnYes.style.fontSize = `${number}vh`;
    return number+=20
}

