const closeIcon = document.querySelector('#closeIcon')
const navbar = document.querySelector('#navbar')
const menuIcon = document.querySelector('#menuIcon')
closeIcon.addEventListener('click',function(){
    navbar.classList.add('hidden')     // hide menu
    closeIcon.classList.add('hidden')  // hide close icon
    menuIcon.classList.remove('hidden')// show hamburger

})
menuIcon.addEventListener('click',function(){
    navbar.classList.remove('hidden')     // show menu
    closeIcon.classList.remove('hidden')  // show close icon
    menuIcon.classList.add('hidden')      // hide hamburger
})