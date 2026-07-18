const form = document.querySelector("form")
form.addEventListener("submit", function (e) {
    e.preventDefault()
    const height = parseInt(document.querySelector("#height").value)
    const weight = parseInt(document.querySelector("#weight").value)
    const result = document.querySelector("#results")

    if (height <= 0 || isNaN(height) || weight <= 0 || isNaN(weight)) {
        result.innerHTML = `<h2>Please give a valid input</h2>`
    } else {
        const bmi = (weight / ((height * height) / 10000)).toFixed(2)

        let category = ""
        if (bmi < 18.6) {
            category = "Under weight"
        } else if (bmi >= 18.6 && bmi <= 24.9) {
            category = "Normal weight"
        } else {
            category = "Over weight"
        }

        result.innerHTML = `<span>${bmi}</span><p>${category}</p>`
    }
})