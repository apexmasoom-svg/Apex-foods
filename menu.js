const fadeimages =
document.querySelectorAll('.pizza');

window.addEventListener('scroll',(fadeup) =>
{
    fadeimages.forEach(img => {
        const rect = 
        img.getBoundingClientRect();
        if (rect.top < window.innerHeight -
            50){
                img.classList.add('show');
            }
        
    });
});