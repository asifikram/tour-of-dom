const placelist = document.getElementById('place-list')
const li = document.createElement('li')
li.innerText = 'pahartoloi'
placelist.appendChild(li)



const mainContainer = document.getElementById('main-container')
const section = document.createElement('section')
const h1 = document.createElement('h1')
h1.innerText = ('my favourite food')
section.appendChild(h1)

const ul = document.createElement('ul')
const li2 = document.createElement('li')
li2.innerText = 'biriyani'
ul.appendChild(li2)

const li3 = document.createElement('li')
li3.innerText = 'borani'
ul.appendChild(li3)

const li4 = document.createElement('li')
li4.innerText = 'salad'
ul.appendChild(li4)
 
section.appendChild(ul)

mainContainer.appendChild(section)



const sectionDress = document.createElement('section')
section.innerHTML = `
 
<h1>MY Eid Dress </h1>
<ul>
   <li>T-shirt</li>
   <li>Lungi</li>
   <li>Sando-Ganji</li>
</ul>

`
mainContainer.appendChild(sectionDress)
