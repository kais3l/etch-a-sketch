function createDivs(num){
    const fragment = document.createDocumentFragment();
    let new_div;
    for(let i=0;i<num;i++){
        new_div = document.createElement("div");
        new_div.classList.add(`gridDiv`)
        new_div.style.width = `${container.clientWidth / sliderInput.value}px`;
        new_div.style.height = `${container.clientHeight / sliderInput.value}px`;
        fragment.appendChild(new_div);
    }
    return fragment;
}

function createGrid(container){
    container.innerHTML = "";
    val.textContent = `${sliderInput.value} x ${sliderInput.value}`;
    const totalSquares = sliderInput.value**2;
    container.appendChild(createDivs((totalSquares)));
}

function clearGrid(){
    container.innerHTML = "";
}
const container = document.querySelector("#container");
const sliderInput = document.querySelector("#gridVal");
const val = document.querySelector("#currVal");
const btn = document.querySelector("#clear");
createGrid(container);


sliderInput.addEventListener("input", () => {
    createGrid(container);
});

/*
    check if the mouse is over any child of the gridDivs 
    change the background color if it is
*/ 
container.addEventListener("mouseover", (event) =>{
    if(event.target.classList.contains("gridDiv"))
    {event.target.style.backgroundColor = "black";}
})

btn.addEventListener("click",()=>{
    clearGrid();
    createGrid(container);
})


