//for making the sidebar collapsible// 
let clickbtn= document.querySelector(".btn1");
clickbtn.addEventListener("click",collapsemenu);


let sidebar=document.getElementById("mysidebar");

function collapsemenu() {
    
    if  (sidebar.style.width ==="0px")
        {sidebar.style.width="185px"}

    else {sidebar.style.width="0px"};
}



