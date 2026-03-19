console.log('extarnal file')

// option 1 to handle event

      function makeYellow(){
            document.body.style.backgroundColor = 'yellow'
        }

        function makeRed(){
            document.body.style.backgroundColor = 'red'
        }


// option 2 : get element by id and then set onclick
const MakeBlue = document.getElementById('btn-make-blue')
       MakeBlue.onclick = function MakeBlue(){
        document.body.style.backgroundColor = 'blue'
       }

  const makepurple = document.getElementById('btn-make-purplre')
       makepurple.onclick = function makepurple(){
        document.body.style.backgroundColor = 'purple'
       }
       
    //option - 3: diffrent way 
    const makegreen = document.getElementById('btn-make-green')
       
      makegreen.onclick = makeGreen

      function makeGreen(){
        document.body.style.backgroundColor = 'green'
      }
      
    //option - 4: AddEventListener
      document.getElementById('btn-make-bluberry').addEventListener('click', function makeblueberry(){
        document.body.style.backgroundColor = 'Gray'
       })   

       document.getElementById('btn-make-brown').addEventListener('click' , function makebrown(){
        document.body.style.backgroundColor = 'brown'
       })

// use mouseover
  document.getElementById('btn-make-another-color').addEventListener('mouseover', function (){
        document.body.style.backgroundColor = 'steelblue'
       })
       
// use mouseout
document.getElementById('btn-diffrent-color').addEventListener('mouseout',function (){
        document.body.style.backgroundColor = 'darkblue'
       })
