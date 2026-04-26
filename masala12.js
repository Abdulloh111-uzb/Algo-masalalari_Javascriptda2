// 12-Misol tarmoqlanuvchi 2
let x = Number(prompt("x:"))
let y = Number(prompt("y:"))
let z = Number(prompt("z:"))

if (x > y && x > z) {
    alert(`Eng katta son: ${x}`)
}
else if (y > x && y > z) {
    alert(`Eng katta son: ${y}`)
}
else {
    alert(`Eng katta son: ${z}`)
}
if (x < y && x < z) {
    alert(`Eng kichik son: ${x}`)
}
else if (y < x && y < z) {
    alert(`Eng kichik son: ${y}`)
}
else {
    alert(`Eng kichik son: ${z}`)
}
