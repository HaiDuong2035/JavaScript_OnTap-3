let products = [
    {
        id: 1,
        name: "Laptop Dell XPS 13",
        price: 28500000,
        stock: 12
    },
    {
        id: 2,
        name: "Chuột Logitech MX Master",
        price: 1850000,
        stock: 34
    },
    {
        id: 3,
        name: "Bàn phím Keychron K2",
        price: 2200000,
        stock: 7
    },
    {
        id: 4,
        name: "Áo thun Basic Uniqlo",
        price: 390000,
        stock: 0
    },
    {
        id: 5,
        name: "Cà phê rang xay 500g",
        price: 185000,
        stock: 58
    }
];
let tbody = document.getElementById("tbody");
// let numPerPage = 10;
// let numPage;
const saveLocal = () => {
    localStorage.setItem("products", JSON.stringify(products));
};
const loadLocal = () => {
    products = JSON.parse(localStorage.getItem("products")) || products;
};
const renderProducts = () => {
    tbody.innerHTML = ``;
    if (products.length === 0) {
        document.getElementById("emptyState").style.display = "inline";
        return;
    } else {
        document.getElementById("emptyState").style.display = "none";
    }
    products.forEach((product, index) => {
        let row = document.createElement("tr");
        row.innerHTML = `
        <td>${index + 1}</td>
        <td class="td-name">${product.name}</td>
        <td class="td-price">${product.price.toLocaleString()} ₫</td>
        <td class="center" style="font-weight: 700">${product.stock}</td>
        <td>
            <div class="td-actions">
            <button class="btn btn-sm btn-edit" onclick="chooseProduct(${product.id})">✏ Sửa</button>
            <button class="btn btn-sm btn-del" onclick="deleteProduct(${product.id})">✕ Xóa</button>
            </div>
        </td>
        `;
        row.id = "row-" + product.id;
        tbody.appendChild(row);
    });
};
loadLocal();
saveLocal();
renderProducts();
let iName = document.getElementById("iName");
let iPrice = document.getElementById("iPrice");
let iStock = document.getElementById("iStock");
const addProduct = () => {
    let nameValue = iName.value.trim();
    let priceValue = iPrice.value.trim();
    let stockValue = iStock.value.trim();
    if (nameValue === "") {
        alert("Vui lòng nhập tên sản phẩm.");
        return;
    } else if (products.find(product => product.name === nameValue)) {
        alert("Tên sản phẩm đã tồn tại.");
        return;
    } else if (priceValue <= 0) {
        alert("Giá phải là số dương lớn hơn 0.")
        return;
    } else if (stockValue < 0 || Number.isInteger(stockValue)) {
        alert("Tồn kho phải là số nguyên lớn hơn hoặc bằng 0.");
        return;
    };
    let newProduct = {
        id: Date.now(),
        name: nameValue,
        price: priceValue,
        stock: stockValue
    };
    products.push(newProduct);
    iName.value = "";
    iPrice.value = "";
    iStock.value = "";
    saveLocal();
    renderProducts();
};
let updateIndex;
let formTitle = document.getElementById("formTitle");
let btnSubmit = document.getElementById("btnSubmit");
let btnUpdate = document.getElementById("btnUpdate");
const chooseProduct = (id) => {
    let product = products.find((product, index) => {
        updateIndex = index;
        return product.id === id;
    });
    iName.value = product.name;
    iPrice.value = product.price;
    iStock.value = product.stock;
    formTitle.textContent = "Chỉnh sửa sản phẩm";
    btnSubmit.style.display = "none";
    btnUpdate.style.display = "inline";
};
const checkNameUpdate = (nameValue) => {
    let index = products.findIndex(product => product.name === nameValue);
    if (index === updateIndex) {
        return 0;
    };
    return 1;
};
const updateProduct = () => {
    let nameValue = iName.value.trim();
    let priceValue = iPrice.value.trim();
    let stockValue = iStock.value.trim();
    if (nameValue === "") {
        alert("Vui lòng nhập tên sản phẩm.");
        return;
    } else if (checkNameUpdate(nameValue)) {
        alert("Tên sản phẩm đã tồn tại.");
        return;
    } else if (priceValue <= 0) {
        alert("Giá phải là số dương lớn hơn 0.")
        return;
    } else if (stockValue < 0 || Number.isInteger(stockValue)) {
        alert("Tồn kho phải là số nguyên lớn hơn hoặc bằng 0.");
        return;
    };
    let newProduct = {
        id: products[updateIndex].id,
        name: nameValue,
        price: priceValue,
        stock: stockValue
    };
    products[updateIndex] = newProduct;
    alert("Cập nhật sản phẩm thành công!");
    iName.value = "";
    iPrice.value = "";
    iStock.value = "";
    formTitle.textContent = "Thêm sản phẩm mới";
    btnSubmit.style.display = "inline";
    btnUpdate.style.display = "none";
    saveLocal();
    renderProducts();
};
const resetForm = () => {
    iName.value = "";
    iPrice.value = "";
    iStock.value = "";
    formTitle.textContent = "Thêm sản phẩm mới";
    btnSubmit.style.display = "inline";
    btnUpdate.style.display = "none";
};
const deleteProduct = (id) => {
    let confirmDelete = confirm("Bạn có chắc muốn xóa sản phẩm không?");
    if (!confirmDelete) {
        return;
    };
    let index = products.findIndex(product => product.id === id);
    products.splice(index, 1);
    alert("Xóa sản phẩm thành công!");
    saveLocal();
    renderProducts();
};
let searchInput = document.getElementById("searchInput");
searchInput.addEventListener("keyup", () => {
    loadLocal();
    products = products.filter(product => product.name.toLowerCase().trim().includes(searchInput.value.toLowerCase().trim()));
    if (searchInput === "") {
        document.getElementById("emptyState").textContent = "Chưa có sản phẩm nào. Hãy thêm sản phẩm đầu tiên!"
        loadLocal();
    } else if (products.length === 0) {
        document.getElementById("emptyState").textContent = "Không tìm thấy sản phẩm phù hợp."
    } else {
        document.getElementById("emptyState").textContent = "Chưa có sản phẩm nào. Hãy thêm sản phẩm đầu tiên!"
    }
    renderProducts();
});
let sortSelect = document.getElementById("sortSelect");
sortSelect.addEventListener("change", () => {
    if (sortSelect.value === "") {
        loadLocal();
    } else if (sortSelect.value === "name_asc") {
        products = products.toSorted((a, b) => a.name.localeCompare(b.name, 'vi'));
    } else if (sortSelect.value === "name_desc") {
        products = products.toSorted((a, b) => b.name.localeCompare(a.name, 'vi'));
    } else if (sortSelect.value === "price_asc") {
        products = products.toSorted((a, b) => a.price - b.price);
    } else if (sortSelect.value === "price_desc") {
        products = products.toSorted((a, b) => b.price - a.price);
    }
    renderProducts();
});
// let fg = document.getElementById("fg");
// let pagInfo = document.getElementById("pagInfo");
// fg.addEventListener("change", changePage = () => {
//     if (fg.value === "5") {
//         numPerPage = 5;
//     } else if (fg.value === "10") {
//         numPerPage = 10;
//     } else if (fg.value === "20") {
//         numPerPage = 20;
//     };
//     numPage = Math.ceil(products.length/numPerPage);
//     for (let i = 0; i < numPage; i++) {
//         let buttonPage = document.createElement("button");

//     };
// });