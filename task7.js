class Box{
    constructor(length, width, height) {
        this.length = length;
        this.width = width;
        this.height = height;
    }
    getVolume(){
        return this.length * this.width * this.height;
    }
}
const test1 = new Box(2,3,4);
const test2 = new Box(5,9,6);
const test3 = new Box(6,6,4);
const test4 = new Box(7,4,2);
const test5 = new Box(8,2,8);

arr = [test3, test2, test1, test4, test5];
function totalNumberOfBoxes(arr){
    let total = 0;
    arr.forEach(box => {
        total += box.getVolume();});
    return arr
}