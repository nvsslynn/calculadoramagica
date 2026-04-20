console.log('Online')
const codigo = '10112010'

function getdisplay(){
    return document.querySelector('#display')
}

function digitar(caracter){
    const display = getdisplay()
    display.value += caracter
}

function apagar(){
    const display = getdisplay()
    display.value = display.value.slice(0, -1)
}

function calcular(){
    const display = getdisplay()
    try {
        display.value = eval(display.value);
    } catch (error) {
        let old = display.value;
        display.value = 'ERR';
        setTimeout(() => {
            display.value = old;
        }, 500);
    }
}

function secret(){
    const display = getdisplay()
    if (display.value === codigo) {
        alert('Você é ousado, gosto disso. Aqui está seu prêmio: https://www.youtube.com/watch?v=dQw4w9WgXcQ');
    } else {
        alert('Boa tentativa.')
    }
}