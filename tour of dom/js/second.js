console.log('second file')

const secondList = document.getElementById('second-list')
const ul = document.createElement('ul')
const li = document.createElement('li')
li.innerText = 'my dynamic team'
ul.appendChild(li)
secondList.appendChild(ul)