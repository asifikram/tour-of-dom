console.log('added the handler file')

      document.getElementById('update-btn').addEventListener('click', function(){
            const title = document.getElementById('Page-title')
            title.innerText = 'How Are You'
         })

   document.getElementById("login-btn").addEventListener("click", function(){
        const loginParagraf = document.getElementById('login-info')
        loginParagraf.innerText = 'login successfully'
      });         