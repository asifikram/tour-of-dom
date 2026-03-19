
const mainContainer = document.getElementById('main-container')
const section = document.createElement('section')
section.innerHTML = `
<h1>my dynamic section </h1>
<p>Extra text added inside paragraph</p>
<ul> 
   <li>first item </li>
   <li>first item </li>
   <li>first item </li>
   <li>first item </li>
</ul>


`

mainContainer.appendChild(section) 