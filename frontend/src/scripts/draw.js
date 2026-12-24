import getCanvasData from "./get-drawing-context"

export default function draw(isDrawing,drawFunc,color,zoom,setImage){
    return (e)=>{
        if (!isDrawing.current) return;

        const [canvas,ctx,x,y]=getCanvasData(e,zoom)
        

        
        drawFunc(ctx,x,y,10,10,setImage,color)
    }
}


function drawRect(ctx,x,y,w,h,setImage,color){
    ctx.fillStyle=color
    ctx.fillRect(x,y,w,h)
}

function clearRect(ctx,x,y,w,h,setImage){
    ctx.clearRect(x,y,w,h)
}

export {drawRect,clearRect}