document.addEventListener ('click',function(e){
if (e.target.classList.contains ('btn')){
const article = e.target.closest ('article');
const valeur = article.querySelector('.value');
valeur.innerText = parseInt(valeur.innerText)+1;
calculTotal()
}


if (e.target.id == 'reset'){
    reinitialiser();
}
})

function calculerTotal() {
    const articles = document.querySelectorAll('article');
    let total = 0;
    let i = 0;
    while (i < articles.length) {
        total += parseInt(articles^[i].querySelector('.value').innerTextt);
        i++;
    }
    document.querySelector('#total').innerText = total;
}

function reinitialiser() {
    const articles = document.querySelectorAll('article');
    let i=0;
    while (i < articles.length) {
        articles[i].querySelector('.value').innerText= 0;
        i++;
    }
    document.querySelector('#total').innerText=0;
}