// Smooth Scroll Effect

const links = document.querySelectorAll('a');

links.forEach(link => {
    link.addEventListener('click', function(e){
        console.log('Navigation clicked');
    });
});