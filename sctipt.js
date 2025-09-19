//  const burgerMenuButton= document.querySelector(".burger")
//     const burgerMenuIcon=document.querySelector(".fa-bars")
//     const burgerMenu= document.querySelector(".links")


//     burgerMenuButton.onclick=function(){
//         burgerMenu.classList.toggle("open")
//         const isOpen = burgerMenu.classList.contains('open') ? 'fa-soid fa-xmark':'fa-solid fa-bars'
//         burgerMenuIcon.classList= isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'
//     }
   const burge = document.querySelector('.burger')
        const burgeIcon = document.querySelector('.burger i')
        const links = document.querySelector('.links')

        burge.onclick = function(){
            links.classList.toggle('open')

            const isOpen = links.classList.contains('open')
            burgeIcon.classList = isOpen ? 'fa-solid fa-xmark' : 'fa=solid fa-bars'
        }