let range = {
    from: 5,
    to: 1,
};
range[Symbol.iterator] = function () { // this method is called when for..of loop tries to iterate over range
    return {
        current: this.from,
        last: this.to,
        next() {
            if (this.current <= this.last) {
                return {
                    done: false, value: this.current++
                }


            }
            else {
                return {
                    done: true
                }
            }
        }

    }
}
for(num of range){
    console.log(num);
}