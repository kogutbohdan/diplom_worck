import getCanvasData from "./get-drawing-context"

export default function draw(isDrawing,drawFunc,color,setPrevious,setNext){
    return (e)=>{
        if (!isDrawing.current) return;

        const [canvas,ctx,x,y]=getCanvasData(e)
        
        
        drawFunc(canvas,ctx,x,y,10,10,setPrevious,setNext,color)
    }
}



export function draw3d(isDrawing,setDraw,getCoords,drawFunc){
    return e=>{
        e.stopPropagation()
        if (!isDrawing) return;
        if (e.delta > 5) return
        const [x,y,z]=getCoords(e)
        drawFunc(setDraw,x,y,z)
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



export function getCoords(f){
    return e=>{
        const normal = e.face.normal.clone().transformDirection(e.object.matrixWorld);
        if (f(normal.dot(e.ray.direction) > 0)) {
            normal.negate();
        }
        const voxel = e.point.clone()
            .addScaledVector(normal, 0.5);
        const x = Math.round(voxel.x);
        const y = Math.round(voxel.y);
        const z = Math.round(voxel.z);
        return [x,y,z]
    }
}

export function drawVoxel(setDraw,x,y,z){
     setDraw(prev=>{
        if (prev.voxels.some((v)=>v.x === x && v.y === y && v.z === z))
            return prev
        return {
            ...prev,
            newVoxels:[...prev.newVoxels,{ x, y, z, i:prev.palette.length-1}],
        }
    })
}

export function redrawVoxel(setDraw,x,y,z){
    setDraw(prev=>{
        const voxel=prev.voxels.find(elem=>elem.x===x && elem.y===y && elem.z===z)
        const filtredVoxels=prev.voxels.filter(elem=>!(elem.x===x && elem.y===y && elem.z===z))
        voxel.i=prev.palette.length-1
        return {
            ...prev,
            voxels:[...filtredVoxels,voxel]
        }
    })
}

export function clearVoxel(setDraw,x,y,z){
    setDraw(prev=>{
        const filtredVoxels=prev.voxels.filter(elem=>!(elem.x===x && elem.y===y && elem.z===z))
        if(filtredVoxels.length>0){
            return {
                ...prev,
                voxels:filtredVoxels
            }
        }
        return prev
    })
}


function drawRect(canvas,ctx,x,y,w,h,setPrevious,setNext,color){
    ctx.fillStyle=color.getRgba()
    ctx.fillRect(x,y,w,h)
    setPrevious(addInList(ctx,canvas,setNext))
}

function clearRect(canvas,ctx,x,y,w,h,setPrevious,setNext){
    ctx.clearRect(x,y,w,h)
    setPrevious(addInList(ctx,canvas,setNext))
}

export {drawRect,clearRect,addInList}