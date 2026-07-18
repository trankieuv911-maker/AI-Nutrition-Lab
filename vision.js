/* ================================= */
/* LẤY CÁC PHẦN TỬ HTML */
/* ================================= */

const imageInput = document.getElementById("imageInput");
const uploadBox = document.getElementById("uploadBox");

const previewArea = document.getElementById("previewArea");
const previewImage = document.getElementById("previewImage");

const changeImageBtn = document.getElementById("changeImageBtn");
const analyzeBtn = document.getElementById("analyzeBtn");

const loadingBox = document.getElementById("loadingBox");
const resultSection = document.getElementById("resultSection");

const newScanBtn = document.getElementById("newScanBtn");
const saveBtn = document.getElementById("saveBtn");

const toast = document.getElementById("toast");

const scanLine = document.querySelector(".scan-line");


/* ================================= */
/* DỮ LIỆU THỰC PHẨM */
/* ================================= */

const foodData = [

    {
        name: "Trứng gà",
        icon: "🥚",

        nutrients: [
            "🟠 Chất đạm",
            "🟡 Chất béo",
            "🟢 Vitamin",
            "🟣 Chất khoáng"
        ],

        role: "Chất đạm giúp xây dựng và sửa chữa các tế bào trong cơ thể.",

        benefit: "Cung cấp protein chất lượng cao, hỗ trợ sự phát triển và hoạt động của cơ thể.",

        advice: "Trứng là thực phẩm giàu chất đạm. Hãy kết hợp với rau xanh và các thực phẩm khác để có bữa ăn cân đối!"
    },

    {
        name: "Quả táo",
        icon: "🍎",

        nutrients: [
            "🔵 Chất đường bột",
            "🟢 Vitamin",
            "🟣 Chất khoáng"
        ],

        role: "Vitamin và chất khoáng giúp cơ thể hoạt động bình thường và tăng cường sức khỏe.",

        benefit: "Cung cấp vitamin, chất xơ và các chất chống oxy hóa có lợi cho cơ thể.",

        advice: "Hãy ăn trái cây đa dạng mỗi ngày để bổ sung nhiều loại vitamin và chất khoáng!"
    },

    {
        name: "Cơm",
        icon: "🍚",

        nutrients: [
            "🔵 Chất đường bột"
        ],

        role: "Chất đường bột cung cấp năng lượng chủ yếu cho các hoạt động của cơ thể.",

        benefit: "Cung cấp năng lượng giúp cơ thể học tập, vui chơi và hoạt động mỗi ngày.",

        advice: "Hãy kết hợp cơm với thực phẩm giàu đạm và rau xanh để bữa ăn đầy đủ dinh dưỡng hơn!"
    },

    {
        name: "Cá",
        icon: "🐟",

        nutrients: [
            "🟠 Chất đạm",
            "🟡 Chất béo",
            "🟣 Chất khoáng"
        ],

        role: "Chất đạm giúp xây dựng cơ thể, còn chất béo cung cấp năng lượng và hỗ trợ hấp thụ một số vitamin.",

        benefit: "Cung cấp protein và nhiều chất dinh dưỡng cần thiết cho cơ thể.",

        advice: "Nên ăn cá kết hợp với rau xanh và các nhóm thực phẩm khác để có chế độ ăn đa dạng!"
    }

];


/* ================================= */
/* CHỌN ẢNH */
/* ================================= */

imageInput.addEventListener("change", function () {

    const file = this.files[0];

    if (!file) return;

    displayImage(file);

});


/* ================================= */
/* HIỂN THỊ ẢNH */
/* ================================= */

function displayImage(file) {

    const reader = new FileReader();

    reader.onload = function (event) {

        previewImage.src = event.target.result;

        uploadBox.style.display = "none";

        previewArea.style.display = "block";

        resultSection.style.display = "none";

    };

    reader.readAsDataURL(file);

}


/* ================================= */
/* KÉO THẢ ẢNH */
/* ================================= */

uploadBox.addEventListener("dragover", function (event) {

    event.preventDefault();

    uploadBox.style.borderColor = "#159b6b";

});


uploadBox.addEventListener("dragleave", function () {

    uploadBox.style.borderColor = "#bde8dc";

});


uploadBox.addEventListener("drop", function (event) {

    event.preventDefault();

    const file = event.dataTransfer.files[0];

    if (file && file.type.startsWith("image/")) {

        displayImage(file);

    }

});


/* ================================= */
/* CHỌN ẢNH KHÁC */
/* ================================= */

changeImageBtn.addEventListener("click", function () {

    imageInput.value = "";

    previewArea.style.display = "none";

    uploadBox.style.display = "grid";

});


/* ================================= */
/* PHÂN TÍCH BẰNG AI */
/* ================================= */

analyzeBtn.addEventListener("click", function () {

    previewArea.style.display = "none";

    loadingBox.style.display = "block";

    scanLine.style.display = "block";

    setTimeout(function () {

        loadingBox.style.display = "none";

        scanLine.style.display = "none";

        showResult();

    }, 2200);

});


/* ================================= */
/* HIỂN THỊ KẾT QUẢ */
/* ================================= */

function showResult() {

    /*
    Mô phỏng AI nhận diện thực phẩm.
    Trong phiên bản hiện tại, hệ thống chọn ngẫu nhiên
    một loại thực phẩm trong dữ liệu.
    */

    const randomIndex = Math.floor(Math.random() * foodData.length);

    const food = foodData[randomIndex];

    document.getElementById("foodIcon").textContent = food.icon;

    document.getElementById("foodName").textContent = food.name;

    document.getElementById("roleText").textContent = food.role;

    document.getElementById("benefitText").textContent = food.benefit;

    document.getElementById("adviceText").textContent = food.advice;


    const nutrientList = document.getElementById("nutrientList");

    nutrientList.innerHTML = "";

    food.nutrients.forEach(function (nutrient) {

        const span = document.createElement("span");

        span.className = "nutrient";

        span.textContent = nutrient;

        nutrientList.appendChild(span);

    });


    resultSection.style.display = "block";

    resultSection.scrollIntoView({
        behavior: "smooth"
    });

}


/* ================================= */
/* PHÂN TÍCH ẢNH KHÁC */
/* ================================= */

newScanBtn.addEventListener("click", function () {

    resultSection.style.display = "none";

    previewArea.style.display = "none";

    uploadBox.style.display = "grid";

    imageInput.value = "";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* ================================= */
/* LƯU KẾT QUẢ */
/* ================================= */

saveBtn.addEventListener("click", function () {

    toast.classList.add("show");

    setTimeout(function () {

        toast.classList.remove("show");

    }, 2500);

});


/* ================================= */
/* NÚT TÌM HIỂU THÊM */
/* ================================= */

document.getElementById("learnBtn").addEventListener("click", function () {

    alert(
        "💡 Hãy tìm hiểu thêm về các nhóm chất dinh dưỡng và vai trò của chúng đối với cơ thể nhé!"
    );

});