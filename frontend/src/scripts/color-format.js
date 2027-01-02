export class ColorFormat{
    constructor({r,g,b,a}){
        this.r=r
        this.g=g
        this.b=b
        this.a=a
    }

    static setColorFormat(setColor){
        return (color)=>{
            setColor(new ColorFormat(color))
        }
    }

    getRgba(){
        return `rgba(${this.r},${this.g},${this.b},${this.a})`
    }

    getForVoxel(){
        return [this.r,this.g,this.b,this.a*255]
    }
}