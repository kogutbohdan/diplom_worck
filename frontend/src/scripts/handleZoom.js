

export default function handleZoom(setZoom){
    return (e)=>{

        console.log(e.key)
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