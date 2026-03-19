console.log('welcom to my dom')
console.log(document.body)


const sections = document.querySelectorAll('section')
for(const section of sections){
    section.style.border = '2px solid steelblue';
    section.style.marginBottom = '5px'
    section.style.paddingLeft = '5px'
    section.style.borderRadius = '5px'
    section.style.backgroundColor = 'lightGray'
}

// const placescontainer = document.getElementById('place-container')
// placescontainer.style.backgroundColor = 'green'

const placescontainer = document.getElementById('place-container')
placescontainer.classList.add('text-center')
placescontainer.classList.remove('text-center')
placescontainer.classList.remove('lerge')