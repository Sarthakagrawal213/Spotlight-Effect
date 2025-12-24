var spot=document.querySelector('#box')
document.addEventListener('mousemove',function(dets){
    spot.style.background=`radial-gradient(300px at ${dets.x}px ${dets.y}px, transparent ,black)`
    
})