export default function getCanvasData(e,zoom){
    const canvas=e.target
    const rect=canvas.getBoundingClientRect()
    const ctx=canvas.getContext("2d")

    const x=(e.clientX-rect.left)*(canvas.width / rect.width)/zoom
    const y=(e.clientY-rect.top)*(canvas.height / rect.height)/zoom
    const cellSize = 10

    const gridX = Math.floor(x/cellSize);
    const gridY = Math.floor(y/cellSize);

    return [canvas,ctx,gridX*cellSize,gridY*cellSize]
}