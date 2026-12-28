import draw,{drawRect,clearRect,addInList} from './draw'
import getCanvasData from './get-drawing-context'


const createEraserOrPencil=instrument=>({isDrawing,color,zoom,setPrevious,setNext})=>{
        return {
            onMouseDown:e=>{
                isDrawing.current=true
                draw(isDrawing,instrument,color,zoom,setPrevious,setNext)(e)
            },
            onMouseUp:()=>isDrawing.current=false,
            onMouseMove:draw(isDrawing,instrument,color,zoom,setPrevious,setNext)
        }
}



const pencil=createEraserOrPencil(drawRect)
const eraser=createEraserOrPencil(clearRect)
const eyedropper=({zoom,setColor})=>{
        return {
            onClick:e=>{
                const [canvas,ctx,x,y]=getCanvasData(e,zoom)
                const pixel=ctx.getImageData(x,y,1,1)
                setColor(`rgba(${pixel.data[0]},${pixel.data[1]},${pixel.data[2]},${pixel.data[3]})`)
            }
        }
    }

const createFigureDraw=figure=>({isDrawing,color,zoom,setPrevious,setNext})=>{
    let start=[]
    return {
        onMouseDown:e=>{
            const [canvas,ctx,x,y]=getCanvasData(e,zoom)
            isDrawing.current=true
            start=[x,y]

        },
        onMouseUp:()=>isDrawing.current=false,
        onMouseMove:e=>{
            const [canvas,ctx,x,y]=getCanvasData(e,zoom)
            if(!isDrawing.current)
                setPrevious(addInList(ctx,canvas,setNext))
            setPrevious(prev=>{
                ctx.putImageData(prev.at(-1),0,0)
                return prev
            })
            figure(ctx,start[0],start[1],x-start[0],y-start[1],color)
        }
    }
}

const pencilRect = createFigureDraw((ctx,x,y,w,h,color)=>{
    ctx.fillStyle=color
    ctx.fillRect(x,y,w,h)
})
const pencilStrokeRect=createFigureDraw((ctx,x,y,w,h,color)=>{
    ctx.strokeStyle = color
    ctx.lineWidth = 10
    ctx.strokeRect(x+5,y+5,w,h)
})

export {pencil,eraser,eyedropper,pencilRect,pencilStrokeRect}