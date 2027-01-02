import draw,{drawRect,clearRect,addInList,draw3d,getCoords,drawVoxel,clearVoxel,redrawVoxel} from './draw'
import { ColorFormat } from './color-format'
import getCanvasData from './get-drawing-context'


const createEraserOrPencil=instrument=>({isDrawing,color,setPrevious,setNext})=>{
        return {
            onMouseDown:e=>{
                isDrawing.current=true
                draw(isDrawing,instrument,color,setPrevious,setNext)(e)
            },
            onMouseUp:()=>isDrawing.current=false,
            onMouseMove:draw(isDrawing,instrument,color,setPrevious,setNext)
        }
}



const pencil=createEraserOrPencil(drawRect)
const eraser=createEraserOrPencil(clearRect)
const createInstrument3D=(getCoords,drawVoxel,action=()=>{})=>({isDrawing,setDraw,setIsDrawing})=>{
    const exit=()=>{
        setIsDrawing(false)
        action(setDraw)
    }
    return {
            onPointerDown:e=>{
                e.stopPropagation()
                setIsDrawing(true)
                draw3d(true,setDraw,getCoords,drawVoxel)(e)
            },
            onPointerUp:exit,
            onPointerLeave:exit,
            onPointerMove:draw3d(isDrawing,setDraw,getCoords,drawVoxel)
        }
}


const pencil3D=createInstrument3D(getCoords(condition=>condition),drawVoxel,setDraw=>{
    setDraw(prev=>{
        return {
            ...prev,
            voxels:[...prev.voxels,...prev.newVoxels],
            newVoxels:[],
        }
    })
})

const eraser3D=createInstrument3D(getCoords(condition=>!condition),clearVoxel)
const brush3D=createInstrument3D(getCoords(condition=>!condition),redrawVoxel)

const createEyedropper=getColor=>({setColor,draw})=>{
        return {
            onClick:e=>{
                setColor(new ColorFormat(getColor({e,draw})))
            }
        }
    }

const eyedropper=createEyedropper(({e})=>{
    const [canvas,ctx,x,y]=getCanvasData(e)
    const pixel=ctx.getImageData(x,y,1,1)
    return {
        r:pixel.data[0],
        g:pixel.data[1],
        b:pixel.data[2],
        a:pixel.data[3]
    }
})
const eyedropper3D=createEyedropper(({e,draw})=>{
    const [x,y,z]=getCoords(condition=>!condition)(e)
    const color_index=draw.voxels.find(elem=>elem.x===x && elem.y===y && elem.z===z).i
    return {
        r:draw.palette[color_index][0],
        g:draw.palette[color_index][1],
        b:draw.palette[color_index][2],
        a:draw.palette[color_index][3]/255
    }
})

const createFigureDraw=figure=>({isDrawing,color,setPrevious,setNext})=>{
    let start=[]
    return {
        onMouseDown:e=>{
            const [canvas,ctx,x,y]=getCanvasData(e)
            isDrawing.current=true
            start=[x,y]

        },
        onMouseUp:()=>isDrawing.current=false,
        onMouseMove:e=>{
            const [canvas,ctx,x,y]=getCanvasData(e)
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


const createRoller=(draw,f)=>({setDraw})=>{
    const between = (value, start, end) =>value >= Math.min(start, end) && value <= Math.max(start, end)
    const isInBox=(elem,prev,x,y,z)=>between(elem.x,prev.start[0],x) && between(elem.y,prev.start[1],y) && between(elem.z,prev.start[2],z)
    
    return {
        onClick:e=>{
            setDraw(prev=>{
                const [x,y,z]=getCoords(f)(e)
                if(prev.start.length>0)
                   return draw(prev,isInBox,x,y,z)
                return {
                    ...prev,
                    start:[x,y,z]
                }
            })
        }
    }
}


const pencilRect = createFigureDraw((ctx,x,y,w,h,color)=>{
    ctx.fillStyle=color.getRgba()
    ctx.fillRect(x,y,w,h)
})
const pencilStrokeRect=createFigureDraw((ctx,x,y,w,h,color)=>{
    ctx.strokeStyle = color.getRgba()
    ctx.lineWidth = 10
    ctx.strokeRect(x+5,y+5,w,h)
})

const roller3D=createRoller((prev,isInBox,x,y,z)=>{
     return {
         ...prev,
         voxels:prev.voxels.map(elem=>{
             if(isInBox(elem,prev,x,y,z))
                 elem.i=prev.palette.length-1
             return elem
         }),
         start:[]
     }
},condition=>!condition)

const rollerEraser3D=createRoller((prev,isInBox,x,y,z)=>{
     return {
         ...prev,
         voxels:prev.voxels.filter(elem=>!isInBox(elem,prev,x,y,z)),
         start:[]
     }
},condition=>!condition)

export {pencil,eraser,eyedropper,pencilRect,pencilStrokeRect,pencil3D,eraser3D,brush3D,eyedropper3D,roller3D,rollerEraser3D}