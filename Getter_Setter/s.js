//getter - methods that makes a property readable 
//setter - methods that makes a property writable

class Rectangle{
    constructor(width,height){
        this.width = width;
        this.height=height;

    }
    set width(netWidth){
        if(netWidth>0){
            this._width= netWidth;
        }else{
            console.error("width must be a positive number");
        }

    }
    set height(netHeight){
        if(netHeight>0){
            this._height= netHeight;
        }else{
            console.error("height must be a positive number");
        }

}
    get width(){
        return this._width;
    }
    get height(){
        return this._height;

    }
    get area(){
        return this._height*this._width;
    }
}

const rectangle = new Rectangle(100,24);
console.log(rectangle.width);
console.log(rectangle.height);
console.log(rectangle.area);