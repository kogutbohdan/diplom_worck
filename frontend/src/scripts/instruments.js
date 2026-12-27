import draw,{drawRect,clearRect} from './draw'
import getCanvasData from './get-drawing-context'


function createEraserOrPencil(instrument){
    return ({isDrawing,color,zoom,setPrevious,setNext})=>{
        return {
            onMouseDown:e=>{
                isDrawing.current=true
                draw(isDrawing,instrument,color,zoom,setPrevious,setNext)(e)
            },
            onMouseUp:()=>isDrawing.current=false,
            onMouseMove:draw(isDrawing,instrument,color,zoom,setPrevious,setNext)
        }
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

export {pencil,eraser,eyedropper}