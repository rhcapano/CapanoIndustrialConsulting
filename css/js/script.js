const topo = document.querySelector(".topo");

window.addEventListener("scroll", ()=>{

    if(window.scrollY > 500){

        topo.style.opacity="1";

    }

    else{

        topo.style.opacity="0";

    }

});