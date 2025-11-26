function checkEven(num) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (num % 2 == 0) {
                resolve("Even Number");
            } else {
                reject("Odd Nmuber");
            }
        }, 1000);
    });
}

checkEven(34).
    then((result) => {
        let mainresult = `updated msg is ${result}`
        console.log(mainresult)
    })
    .catch(error => console.log(error))

//asynchronus function
async function getresult() {
    try {
        const result = await checkEven(345)
        console.log(result)
    }
    catch (error) {
        console.log(error);
    }
}
getresult();

//////////////////////////
const mainDiv = document.getElementById("main-content");
async function getData() {
    try {
        const result = await fetch("https://fakestoreapi.com/products/");
        const data = await result.json()
        data.map((element) => {
            const subDiv = document.createElement("div")
            subDiv.className = "card"
            subDiv.innerHTML = `<img src=${element.image} alt="" />
            <h1>${element.title}</h1>
            <p>${element.description}</p>
            <p class="price">Rs ${element.price}</p>
            `;
            mainDiv.appendChild(subDiv)
        })
    } catch (error) {
        console.log(mapObj);
    }
}
getData()


