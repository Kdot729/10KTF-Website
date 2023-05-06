function add(num1: number, num2: number): number {
    return num1 + num2;
}


function sum(numbers: number[]): number {
    return numbers.reduce((a, b) => a + b)
}

window.addEventListener('load', () => {
    console.log(add(2,2));
    console.log(sum([1,2,3,4,5]));
})