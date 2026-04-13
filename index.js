/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

const numInp = document.getElementById("num-inp")
const button = document.querySelector("button")
const lengthDesc = document.getElementById("length-desc")
const volumeDesc = document.getElementById("volume-desc")
const massDesc = document.getElementById("mass-desc")

if (numInp.value === "") {
    lengthDesc.innerHTML = `
            __ meters = __ feet | __ feet = __ meters
            `
    volumeDesc.innerHTML = `
            __ litres = __ gallons | __ gallons = __ liters
            `
    massDesc.innerHTML = `
            __ kilos = __ pounds | __ pounds = __ kilos
            `
}

button.addEventListener("click", function() {
    let val = Number(numInp.value)
    displayLength(val)
    displayVolume(val)
    displayMass(val)
})

function displayLength(num) {
    let inFeet = (num * 3.280839895).toFixed(3)
    let inMeters = (num * 0.3048).toFixed(3)
    num = num.toFixed(2)

    lengthDesc.innerHTML = `
            ${num} meters = ${inFeet} feet | ${num} feet = ${inMeters} meters
            `
}

function displayVolume(num) {
    let inGallons = (num * 0.2641720524).toFixed(3)
    let inLiters = (num * 3.785411784).toFixed(3)
    num = num.toFixed(2)

    volumeDesc.innerHTML = `
            ${num} litres = ${inGallons} gallons | ${num} gallons = ${inLiters} liters
            `
}

function displayMass(num) {
    let inPounds = (num * 2.2046226218).toFixed(3)
    let inKilos = (num * 0.45359237).toFixed(3)
    num = num.toFixed(2)

    massDesc.innerHTML = `
            ${num} kilos = ${inPounds} pounds | ${num} pounds = ${inKilos} kilos
            `
}