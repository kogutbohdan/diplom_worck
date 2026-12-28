import getCanvasData from "./get-drawing-context"

export default function draw(isDrawing,drawFunc,color,zoom,setPrevious,setNext){
    return (e)=>{
        if (!isDrawing.current) return;

        const [canvas,ctx,x,y]=getCanvasData(e,zoom)
        
        
        drawFunc(canvas,ctx,x,y,10,10,setPrevious,setNext,color)
    }
}


const addInList=(ctx,canvas,setNext)=>prev=>{
    const current=prev.at(-1)
    const newData=ctx.getImageData(0,0,canvas.width,canvas.height)
    if(current.data.every((pixel,i)=>pixel===newData.data[i]))
        return prev
    setNext([])
    return [...prev,newData]
}

function drawRect(canvas,ctx,x,y,w,h,setPrevious,setNext,color){
    ctx.fillStyle=color
    ctx.fillRect(x,y,w,h)
    setPrevious(addInList(ctx,canvas,setNext))
}

function clearRect(canvas,ctx,x,y,w,h,setPrevious,setNext){
    ctx.clearRect(x,y,w,h)
    setPrevious(addInList(ctx,canvas,setNext))
}

export {drawRect,clearRect,addInList}