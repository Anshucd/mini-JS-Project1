let rect=document.querySelector('#centre')
rect.addEventListener('mousemove',function(details){
    let rectangleLocation=rect.getBoundingClientRect();
    let insiderectval=details.clientX-rectangleLocation.left;
    if(insiderectval<rectangleLocation.width/2){
        let redcolor=gsap.utils.mapRange(0,rectangleLocation.width/2,255,0,insiderectval);
        gsap.to(rect,{
            backgroundColor:`rgb(${redcolor},0,0)`
        })
 
    }
    else{
         let bluecolor=gsap.utils.mapRange(rectangleLocation.width/2,rectangleLocation.width,0,255,insiderectval);
        gsap.to(rect,{
            backgroundColor:`rgb(0,0,${bluecolor})`
        })
        
    }
});
rect.addEventListener('mouseleave',function(){
    gsap.to(rect,{backgroundColor:'white'});
})