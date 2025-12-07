function seeMore (e){
    para.innerText="Lorem, ipsum dolor sit amet consectetur adipisicing elit. Explicabo enim quae facilis! Magni?Lorem ipsum dolor sit amet consectetur. Nobis ipsum tempora at. Quos, minima ab."
    btn.innerText="See Less"

}


function lessMore (e){
    para.innerText="Lorem ipsum dolor sit amet."
    btn.innerText="See More"
}



function expand(){
    if (btn.innerText == "See More"){
        return seeMore(this);

    }else{
        return lessMore (this)
    }
}