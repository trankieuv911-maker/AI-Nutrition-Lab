// ===============================
// GIAO DIỆN 4: BỮA ĂN THÔNG MINH
// ===============================


// ===============================
// DỮ LIỆU THỰC PHẨM
// ===============================

const foodData = {

    rice: {
        name: "Cơm",
        icon: "🍚",
        calories: 200,
        protein: 4,
        lipid: 1,
        glucid: 45,
        vitamin: 5
    },

    bread: {
        name: "Bánh mì",
        icon: "🍞",
        calories: 150,
        protein: 5,
        lipid: 2,
        glucid: 28,
        vitamin: 4
    },

    potato: {
        name: "Khoai tây",
        icon: "🥔",
        calories: 130,
        protein: 3,
        lipid: 0,
        glucid: 30,
        vitamin: 8
    },

    chicken: {
        name: "Thịt gà",
        icon: "🍗",
        calories: 250,
        protein: 30,
        lipid: 12,
        glucid: 0,
        vitamin: 5
    },

    egg: {
        name: "Trứng",
        icon: "🥚",
        calories: 140,
        protein: 13,
        lipid: 10,
        glucid: 1,
        vitamin: 8
    },

    fish: {
        name: "Cá",
        icon: "🐟",
        calories: 180,
        protein: 25,
        lipid: 8,
        glucid: 0,
        vitamin: 6
    },

    avocado: {
        name: "Bơ",
        icon: "🥑",
        calories: 160,
        protein: 2,
        lipid: 15,
        glucid: 9,
        vitamin: 20
    },

    peanut: {
        name: "Đậu phộng",
        icon: "🥜",
        calories: 170,
        protein: 7,
        lipid: 15,
        glucid: 6,
        vitamin: 5
    },

    apple: {
        name: "Táo",
        icon: "🍎",
        calories: 95,
        protein: 1,
        lipid: 0,
        glucid: 25,
        vitamin: 20
    },

    orange: {
        name: "Cam",
        icon: "🍊",
        calories: 80,
        protein: 1,
        lipid: 0,
        glucid: 20,
        vitamin: 35
    },

    vegetable: {
        name: "Rau xanh",
        icon: "🥦",
        calories: 50,
        protein: 3,
        lipid: 0,
        glucid: 10,
        vitamin: 40
    },

    milk: {
        name: "Sữa",
        icon: "🥛",
        calories: 120,
        protein: 8,
        lipid: 5,
        glucid: 12,
        vitamin: 15
    },

    yogurt: {
        name: "Sữa chua",
        icon: "🥣",
        calories: 100,
        protein: 5,
        lipid: 3,
        glucid: 12,
        vitamin: 10
    }

};


// ===============================
// BIẾN LƯU KHẨU PHẦN
// ===============================

let selectedFoods = [];


// ===============================
// LẤY CÁC PHẦN TỬ HTML
// ===============================

const foodItems =
    document.querySelectorAll(".food-item");

const mealTray =
    document.getElementById("mealTray");

const searchFood =
    document.getElementById("searchFood");

const evaluateButton =
    document.getElementById("evaluateButton");

const aiFeedback =
    document.getElementById("aiFeedback");

const calories =
    document.getElementById("calories");

const protein =
    document.getElementById("protein");

const lipid =
    document.getElementById("lipid");

const glucid =
    document.getElementById("glucid");

const vitamin =
    document.getElementById("vitamin");

const nutritionChart =
    document.getElementById("nutritionChart");


// ===============================
// THÊM THỰC PHẨM VÀO KHAY
// ===============================

foodItems.forEach(function (foodButton) {

    foodButton.addEventListener("click", function () {

        const foodId =
            foodButton.getAttribute("data-food");

        selectedFoods.push(foodId);

        renderMealTray();

        updateNutrition();

    });

});


// ===============================
// HIỂN THỊ KHAY THỰC PHẨM
// ===============================

function renderMealTray() {

    if (selectedFoods.length === 0) {

        mealTray.innerHTML = `

            <div class="empty-tray">

                🍽️

                <p>
                    Hãy chọn thực phẩm
                    để thêm vào khay
                </p>

            </div>

        `;

        return;

    }


    mealTray.innerHTML = "";


    selectedFoods.forEach(function (foodId, index) {

        const food =
            foodData[foodId];


        const foodElement =
            document.createElement("div");


        foodElement.className =
            "tray-food";


        foodElement.innerHTML = `

            ${food.icon}

            <span>
                ${food.name}
            </span>

            <button
                class="remove-food"
                onclick="removeFood(${index})">

                ✕

            </button>

        `;


        mealTray.appendChild(foodElement);

    });

}


// ===============================
// XÓA THỰC PHẨM
// ===============================

function removeFood(index) {

    selectedFoods.splice(index, 1);

    renderMealTray();

    updateNutrition();

}


// ===============================
// TÍNH DINH DƯỠNG
// ===============================

function updateNutrition() {

    let totalCalories = 0;

    let totalProtein = 0;

    let totalLipid = 0;

    let totalGlucid = 0;

    let totalVitamin = 0;


    selectedFoods.forEach(function (foodId) {

        const food =
            foodData[foodId];


        totalCalories +=
            food.calories;

        totalProtein +=
            food.protein;

        totalLipid +=
            food.lipid;

        totalGlucid +=
            food.glucid;

        totalVitamin +=
            food.vitamin;

    });


    calories.textContent =
        totalCalories + " kcal";


    protein.textContent =
        totalProtein + " g";


    lipid.textContent =
        totalLipid + " g";


    glucid.textContent =
        totalGlucid + " g";


    vitamin.textContent =
        totalVitamin + "%";


    updateChart(
        totalProtein,
        totalLipid,
        totalGlucid
    );

}


// ===============================
// CẬP NHẬT BIỂU ĐỒ
// ===============================

function updateChart(
    proteinValue,
    lipidValue,
    glucidValue
) {

    const total =
        proteinValue +
        lipidValue +
        glucidValue;


    if (total === 0) {

        nutritionChart.style.background =
            "conic-gradient(#dfe9ed 0% 100%)";

        return;

    }


    const proteinPercent =
        proteinValue / total * 100;


    const lipidPercent =
        lipidValue / total * 100;


    const glucidPercent =
        glucidValue / total * 100;


    nutritionChart.style.background = `conic-gradient(

        #168aad 0% ${proteinPercent}%,

        #28a86b ${proteinPercent}%
        ${proteinPercent + lipidPercent}%,

        #f6c453
        ${proteinPercent + lipidPercent}%
        100%

    )`;

}


// ===============================
// TÌM KIẾM THỰC PHẨM
// ===============================

searchFood.addEventListener("input", function () {

    const keyword =
        searchFood.value.toLowerCase();


    foodItems.forEach(function (foodButton) {

        const foodName =
            foodButton.textContent.toLowerCase();


        if (foodName.includes(keyword)) {

            foodButton.style.display =
                "block";

        } else {

            foodButton.style.display =
                "none";

        }

    });

});


// ===============================
// HOÀN THÀNH CHẶNG 4
// ===============================

evaluateButton.addEventListener("click", function () {

    if (selectedFoods.length === 0) {

        aiFeedback.className =
            "ai-feedback warning";


        aiFeedback.innerHTML = `

            <span>⚠️</span>

            <p>

                Bạn chưa chọn thực phẩm nào.
                Hãy thiết kế một bữa ăn trước nhé!

            </p>

        `;

        return;

    }


    const totalCalories =
        selectedFoods.reduce(function (
            total,
            foodId
        ) {

            return total +
                foodData[foodId].calories;

        }, 0);


    // ===============================
    // GHI NHẬN CHẶNG 4
    // ===============================

    localStorage.setItem(
        "stage4Completed",
        "true"
    );


    aiFeedback.className =
        "ai-feedback success";


    aiFeedback.innerHTML = `

        <span>🤖</span>

        <p>

            🎉 Tuyệt vời!

            <br><br>

            Bạn đã hoàn thành
            <strong>Bữa ăn thông minh</strong>.

            <br><br>

            🔥 Tổng năng lượng:
            ${totalCalories} kcal

            <br><br>

            bữa ăn đã được ghi nhận!

        </p>

    `;

});