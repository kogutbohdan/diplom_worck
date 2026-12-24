import draw,{drawRect,clearRect} from './draw'
import getCanvasData from './get-drawing-context'


function createEraserOrPencil(instrument){
    return (isDrawing,color,zoom,setImage)=>{
        return {
            onMouseDown:e=>{
                isDrawing.current=true
                draw(isDrawing,instrument,color,zoom,setImage)(e)
            },
            onMouseUp:()=>isDrawing.current=false,
            onMouseMove:draw(isDrawing,instrument,color,zoom,setImage)
        }
    }
}


const pencil=createEraserOrPencil(drawRect)
const eraser=createEraserOrPencil(clearRect)
const eyedropper=(isDrawing,color,zoom,setImage,image,setColor)=>{
        return {
            onClick:e=>{
                const [canvas,ctx,x,y]=getCanvasData(e,zoom)
                const pixel=ctx.getImageData(x,y,1,1)
                setColor(`rgba(${pixel.data[0]},${pixel.data[1]},${pixel.data[2]},${pixel.data[3]})`)
            }
        }
    }

export {pencil,eraser,eyedropper}