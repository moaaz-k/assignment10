var bookmarker = document.getElementById("Bookmarker")
var websiteurl = document.getElementById("websiteURL")
var addbtn = document.getElementById("addbtn")

if (localStorage.getItem("productlist")) {
    var productlist = JSON.parse(localStorage.getItem("productlist"))
} else {
    var productlist = []
}

displayProducts()

function addproduct() {
    var product = {
        name: bookmarker.value,
        web: websiteurl.value,
    }
    productlist.push(product)
    localStorage.setItem("productlist", JSON.stringify(productlist))
    clearInputs()
    displayProducts()
}

function clearInputs() {
    bookmarker.value = ''
    websiteurl.value = ''
}

function displayProducts() {
    var cartoona = ``;
    for (var i = 0; i < productlist.length; i++) {
        cartoona += `
        <tr>
            <td>${i + 1}</td>
            <td>${productlist[i].name}</td>
            <td><a href="${productlist[i].web}" target="_blank" class="btn btn-success">Visit</a></td>
            <td><button onclick="deleteproduct(${i})" class="btn btn-danger">Delete</button></td>
        </tr>
        `;
    }
    document.getElementById("tableBody").innerHTML = cartoona
}

function deleteproduct(index) {
    productlist.splice(index, 1)
    localStorage.setItem("productlist", JSON.stringify(productlist))
    displayProducts()
}