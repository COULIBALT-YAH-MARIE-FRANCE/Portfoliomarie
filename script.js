window.onload = function(){
    console.log("le portfolio de Marie-France est pret !");
    const backToTop = 
    document.createElement("button");
    backToTop.innerHTML ="";
    backToTop.setAttribute("id","backToTop");
    document.body.appendChild(backToTop);
    window.onscroll = function(){
        (document.body.scrollTop > 300 \\
         document.documentElement.scrollTop >
         300 ){
                 backToTop.style.display = 
                 "block";
         }else{
            backToTop.style.display = "none";
         }
    };
    backToTop.onclick = function(){
        window.scrollTo({
            top:0,
            behavior: 'smooth'
        });
    };
};