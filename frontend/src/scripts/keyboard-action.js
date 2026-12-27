

function handleZoom(setZoom){
    return (e)=>{
        if (e.ctrlKey && (e.key==="+" || e.key==="=")){
            e.preventDefault()
            setZoom(zoom=>zoom+0.1)
            console.log("zoom")
        }

        if (e.ctrlKey && e.key==="-"){
            e.preventDefault()
            setZoom(zoom=>{
                const value=zoom-0.1
                if (value<=0.1){
                    return 0.1
                }
                return value
            })
            console.log("zoom2")
        }

        if(e.ctrlKey && e.key==="0"){
            e.preventDefault()
            setZoom(1)
            console.log("zoom3")
        }
    }
}

function stateControl(canvas,setPrevious,setNext){
    return e=>{
        if (e.ctrlKey && e.key==="z"){
            e.preventDefault()
            console.log("click",e.key)
            setPrevious(prev=>{
                if (prev.length>1){
                    const current=prev.at(-1)
                    setNext(next=>[...next,current])
                    return prev.slice(0,-1)
                }
                return prev
            })
        }

        if (e.ctrlKey && e.key==="y"){
            e.preventDefault()
            setNext(next=>{
                if(next.length>0){
                    const current=next.at(-1)
                    setPrevious(prev=>[...prev,current])
                    return next.slice(0,-1)
                }
                return next
            })
        }

        setPrevious(prev=>{
            const ctx=canvas.getContext("2d")
            ctx.putImageData(prev.at(-1),0,0)
            return prev      
        })
    }
}



export {handleZoom,stateControl}