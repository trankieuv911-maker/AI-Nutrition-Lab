const foodGrid = document.getElementById("foodGrid");
const foodCount = document.getElementById("foodCount");

const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");

const aiEmpty = document.getElementById("aiEmpty");
const aiContent = document.getElementById("aiContent");

const selectedIcon = document.getElementById("selectedIcon");
const selectedName = document.getElementById("selectedName");

const analyzeBtn = document.getElementById("analyzeBtn");
const aiLoading = document.getElementById("aiLoading");
const analysisResult = document.getElementById("analysisResult");

const foodCategory = document.getElementById("foodCategory");
const freshnessInfo = document.getElementById("freshnessInfo");
const storageInfo = document.getElementById("storageInfo");
const safetyInfo = document.getElementById("safetyInfo");

let currentCategory = "all";
let selectedFood = null;

/* ================= DỮ LIỆU THỰC PHẨM ================= */

const foods = [

    // THỊT
    {
        name: "Thịt heo",
        icon: "🥩",
        category: "meat",
        categoryName: "Thịt",
        status: "safe",
        statusText: "🟢 An toàn khi bảo quản đúng cách",
        freshness: "Thịt có màu hồng tự nhiên, bề mặt khô ráo và không có mùi bất thường.",
        storage: "Bảo quản trong ngăn mát tủ lạnh và sử dụng trong thời gian phù hợp.",
        safety: "Nấu chín kỹ trước khi ăn."
    },

    {
        name: "Thịt gà",
        icon: "🍗",
        category: "meat",
        categoryName: "Thịt",
        status: "safe",
        statusText: "🟢 An toàn khi bảo quản đúng cách",
        freshness: "Thịt có màu tự nhiên, không bị nhớt và không có mùi lạ.",
        storage: "Bảo quản lạnh và tách riêng với thực phẩm ăn sống.",
        safety: "Nấu chín kỹ để đảm bảo an toàn."
    },

    {
        name: "Thịt bò",
        icon: "🥩",
        category: "meat",
        categoryName: "Thịt",
        status: "safe",
        statusText: "🟢 Kiểm tra màu sắc trước khi sử dụng",
        freshness: "Thịt có màu đỏ tự nhiên, bề mặt không có dấu hiệu bất thường.",
        storage: "Bảo quản lạnh và sử dụng trong thời gian ngắn.",
        safety: "Không sử dụng thịt có mùi bất thường."
    },

    {
        name: "Thịt vịt",
        icon: "🍖",
        category: "meat",
        categoryName: "Thịt",
        status: "warning",
        statusText: "🟡 Cần kiểm tra độ tươi",
        freshness: "Kiểm tra màu sắc, mùi và bề mặt của thịt.",
        storage: "Bảo quản lạnh và đậy kín thực phẩm.",
        safety: "Nấu chín kỹ trước khi sử dụng."
    },


    // CÁ & HẢI SẢN
    {
        name: "Cá",
        icon: "🐟",
        category: "seafood",
        categoryName: "Cá & Hải sản",
        status: "warning",
        statusText: "🟡 Cần kiểm tra độ tươi",
        freshness: "Cá tươi thường có mắt trong, mang có màu tự nhiên và không có mùi lạ.",
        storage: "Bảo quản lạnh hoặc sử dụng sớm sau khi mua.",
        safety: "Nấu chín kỹ trước khi ăn."
    },

    {
        name: "Tôm",
        icon: "🦐",
        category: "seafood",
        categoryName: "Cá & Hải sản",
        status: "warning",
        statusText: "🟡 Cần kiểm tra độ tươi",
        freshness: "Vỏ tôm sáng, thân chắc và không có mùi bất thường.",
        storage: "Bảo quản lạnh và không để ở nhiệt độ phòng quá lâu.",
        safety: "Nấu chín kỹ trước khi sử dụng."
    },

    {
        name: "Cua",
        icon: "🦀",
        category: "seafood",
        categoryName: "Cá & Hải sản",
        status: "safe",
        statusText: "🟢 An toàn khi chế biến đúng cách",
        freshness: "Cua có mùi tự nhiên, không có dấu hiệu bất thường.",
        storage: "Bảo quản phù hợp và sử dụng sớm.",
        safety: "Cần chế biến chín kỹ."
    },

    {
        name: "Mực",
        icon: "🦑",
        category: "seafood",
        categoryName: "Cá & Hải sản",
        status: "warning",
        statusText: "🟡 Cần kiểm tra độ tươi",
        freshness: "Mực tươi có màu sáng, thân săn chắc và không có mùi lạ.",
        storage: "Bảo quản trong ngăn mát hoặc ngăn đông phù hợp.",
        safety: "Không sử dụng nếu có dấu hiệu bất thường."
    },

    {
        name: "Nghêu",
        icon: "🐚",
        category: "seafood",
        categoryName: "Cá & Hải sản",
        status: "warning",
        statusText: "🟡 Cần kiểm tra kỹ",
        freshness: "Nghêu còn tươi thường có vỏ đóng hoặc phản ứng khi chạm vào.",
        storage: "Bảo quản đúng cách và sử dụng sớm.",
        safety: "Nấu chín kỹ trước khi ăn."
    },


    // RAU CỦ
    {
        name: "Rau cải",
        icon: "🥬",
        category: "vegetable",
        categoryName: "Rau củ",
        status: "safe",
        statusText: "🟢 Rửa sạch trước khi sử dụng",
        freshness: "Lá rau có màu tự nhiên, không bị úa hoặc dập nát nhiều.",
        storage: "Bảo quản nơi mát hoặc trong ngăn mát tủ lạnh.",
        safety: "Rửa sạch trước khi chế biến."
    },

    {
        name: "Cà rốt",
        icon: "🥕",
        category: "vegetable",
        categoryName: "Rau củ",
        status: "safe",
        statusText: "🟢 An toàn khi sử dụng đúng cách",
        freshness: "Củ cứng, màu sắc tự nhiên và không có dấu hiệu thối hỏng.",
        storage: "Bảo quản nơi khô ráo, thoáng mát.",
        safety: "Rửa sạch trước khi sử dụng."
    },

    {
        name: "Cà chua",
        icon: "🍅",
        category: "vegetable",
        categoryName: "Rau củ",
        status: "safe",
        statusText: "🟢 Kiểm tra độ tươi",
        freshness: "Cà chua có màu tự nhiên, không bị mốc hoặc dập nát bất thường.",
        storage: "Bảo quản ở nơi thoáng mát.",
        safety: "Rửa sạch trước khi ăn hoặc chế biến."
    },

    {
        name: "Khoai tây",
        icon: "🥔",
        category: "vegetable",
        categoryName: "Rau củ",
        status: "warning",
        statusText: "🟡 Cần kiểm tra kỹ",
        freshness: "Không nên sử dụng khoai tây bị hư hỏng hoặc có dấu hiệu bất thường.",
        storage: "Bảo quản nơi khô ráo, tránh ánh sáng trực tiếp.",
        safety: "Kiểm tra kỹ trước khi chế biến."
    },

    {
        name: "Bông cải xanh",
        icon: "🥦",
        category: "vegetable",
        categoryName: "Rau củ",
        status: "safe",
        statusText: "🟢 Rửa sạch trước khi sử dụng",
        freshness: "Bông cải có màu xanh tự nhiên, không bị úa hoặc mốc.",
        storage: "Bảo quản trong ngăn mát tủ lạnh.",
        safety: "Rửa sạch trước khi chế biến."
    },

    {
        name: "Dưa leo",
        icon: "🥒",
        category: "vegetable",
        categoryName: "Rau củ",
        status: "safe",
        statusText: "🟢 An toàn khi sử dụng đúng cách",
        freshness: "Dưa leo còn cứng, màu sắc tự nhiên và không bị nhớt.",
        storage: "Bảo quản nơi mát hoặc trong tủ lạnh.",
        safety: "Rửa sạch trước khi ăn."
    },


    // TRÁI CÂY
    {
        name: "Táo",
        icon: "🍎",
        category: "fruit",
        categoryName: "Trái cây",
        status: "safe",
        statusText: "🟢 Rửa sạch trước khi ăn",
        freshness: "Vỏ táo không bị mốc hoặc có dấu hiệu hư hỏng.",
        storage: "Bảo quản nơi mát hoặc trong ngăn mát tủ lạnh.",
        safety: "Rửa sạch trước khi sử dụng."
    },

    {
        name: "Chuối",
        icon: "🍌",
        category: "fruit",
        categoryName: "Trái cây",
        status: "safe",
        statusText: "🟢 An toàn khi sử dụng đúng cách",
        freshness: "Chuối có màu sắc phù hợp với độ chín và không bị mốc.",
        storage: "Bảo quản nơi thoáng mát.",
        safety: "Không ăn quả có dấu hiệu hư hỏng."
    },

    {
        name: "Cam",
        icon: "🍊",
        category: "fruit",
        categoryName: "Trái cây",
        status: "safe",
        statusText: "🟢 Rửa sạch trước khi ăn",
        freshness: "Vỏ cam không bị mốc và có mùi tự nhiên.",
        storage: "Bảo quản nơi thoáng mát.",
        safety: "Rửa sạch trước khi sử dụng."
    },

    {
        name: "Xoài",
        icon: "🥭",
        category: "fruit",
        categoryName: "Trái cây",
        status: "safe",
        statusText: "🟢 Kiểm tra độ chín",
        freshness: "Xoài không bị mốc hoặc có mùi bất thường.",
        storage: "Bảo quản phù hợp với độ chín của quả.",
        safety: "Rửa sạch trước khi ăn."
    },

    {
        name: "Dưa hấu",
        icon: "🍉",
        category: "fruit",
        categoryName: "Trái cây",
        status: "safe",
        statusText: "🟢 Sử dụng khi còn tươi",
        freshness: "Ruột quả có màu tự nhiên và không có dấu hiệu hư hỏng.",
        storage: "Bảo quản trong tủ lạnh sau khi cắt.",
        safety: "Dùng dụng cụ sạch khi cắt."
    },

    {
        name: "Thanh long",
        icon: "🐉",
        category: "fruit",
        categoryName: "Trái cây",
        status: "safe",
        statusText: "🟢 Rửa sạch trước khi ăn",
        freshness: "Vỏ và ruột quả không có dấu hiệu mốc hoặc hư hỏng.",
        storage: "Bảo quản nơi mát hoặc trong tủ lạnh.",
        safety: "Rửa sạch trước khi sử dụng."
    },


    // TRỨNG & SỮA
    {
        name: "Trứng gà",
        icon: "🥚",
        category: "egg-milk",
        categoryName: "Trứng & Sữa",
        status: "warning",
        statusText: "🟡 Cần kiểm tra hạn sử dụng",
        freshness: "Vỏ trứng sạch, không nứt và không có mùi bất thường.",
        storage: "Bảo quản trong tủ lạnh.",
        safety: "Nấu chín trước khi sử dụng."
    },

    {
        name: "Trứng vịt",
        icon: "🥚",
        category: "egg-milk",
        categoryName: "Trứng & Sữa",
        status: "warning",
        statusText: "🟡 Cần kiểm tra kỹ",
        freshness: "Kiểm tra vỏ trứng và tình trạng bảo quản.",
        storage: "Bảo quản lạnh.",
        safety: "Nấu chín kỹ trước khi ăn."
    },

    {
        name: "Sữa",
        icon: "🥛",
        category: "egg-milk",
        categoryName: "Trứng & Sữa",
        status: "warning",
        statusText: "🟡 Kiểm tra hạn sử dụng",
        freshness: "Kiểm tra hạn sử dụng và trạng thái bao bì.",
        storage: "Bảo quản theo hướng dẫn trên bao bì.",
        safety: "Không sử dụng sản phẩm đã hết hạn."
    },

    {
        name: "Sữa chua",
        icon: "🥣",
        category: "egg-milk",
        categoryName: "Trứng & Sữa",
        status: "safe",
        statusText: "🟢 Bảo quản đúng nhiệt độ",
        freshness: "Bao bì nguyên vẹn và còn hạn sử dụng.",
        storage: "Bảo quản trong ngăn mát tủ lạnh.",
        safety: "Kiểm tra hạn sử dụng trước khi ăn."
    },


    // TINH BỘT
    {
        name: "Gạo",
        icon: "🍚",
        category: "grain",
        categoryName: "Tinh bột & Ngũ cốc",
        status: "safe",
        statusText: "🟢 Bảo quản nơi khô ráo",
        freshness: "Hạt gạo khô, không có mùi lạ hoặc dấu hiệu mốc.",
        storage: "Bảo quản trong hộp kín, nơi khô ráo.",
        safety: "Kiểm tra gạo trước khi nấu."
    },

    {
        name: "Bánh mì",
        icon: "🍞",
        category: "grain",
        categoryName: "Tinh bột & Ngũ cốc",
        status: "warning",
        statusText: "🟡 Cần kiểm tra độ tươi",
        freshness: "Không có dấu hiệu mốc hoặc mùi bất thường.",
        storage: "Bảo quản trong bao bì sạch và kín.",
        safety: "Không sử dụng bánh mì bị mốc."
    },

    {
        name: "Ngô",
        icon: "🌽",
        category: "grain",
        categoryName: "Tinh bột & Ngũ cốc",
        status: "safe",
        statusText: "🟢 Kiểm tra độ tươi",
        freshness: "Hạt ngô có màu tự nhiên và không bị mốc.",
        storage: "Bảo quản nơi khô ráo hoặc trong tủ lạnh.",
        safety: "Rửa sạch trước khi chế biến."
    },

    {
        name: "Khoai lang",
        icon: "🍠",
        category: "grain",
        categoryName: "Tinh bột & Ngũ cốc",
        status: "safe",
        statusText: "🟢 An toàn khi bảo quản đúng cách",
        freshness: "Củ không bị mốc, thối hoặc có mùi bất thường.",
        storage: "Bảo quản nơi khô ráo, thoáng mát.",
        safety: "Rửa sạch trước khi chế biến."
    },

    {
        name: "Yến mạch",
        icon: "🌾",
        category: "grain",
        categoryName: "Tinh bột & Ngũ cốc",
        status: "safe",
        statusText: "🟢 Kiểm tra hạn sử dụng",
        freshness: "Sản phẩm khô, không có mùi lạ hoặc dấu hiệu mốc.",
        storage: "Đậy kín sau khi mở bao bì.",
        safety: "Kiểm tra hạn sử dụng trước khi dùng."
    }

];

/* ================= HIỂN THỊ THỰC PHẨM ================= */

function displayFoods() {

    const keyword = searchInput.value.toLowerCase().trim();

    const filteredFoods = foods.filter(food => {

        const matchCategory =
            currentCategory === "all" ||
            food.category === currentCategory;

        const matchSearch =
            food.name.toLowerCase().includes(keyword);

        return matchCategory && matchSearch;

    });

    foodGrid.innerHTML = "";

    foodCount.textContent = `${filteredFoods.length} thực phẩm`;

    if (filteredFoods.length === 0) {

        foodGrid.innerHTML = `
            <div class="no-result">
                🔍 Không tìm thấy thực phẩm phù hợp
            </div>
        `;

        return;
    }

    filteredFoods.forEach(food => {

        const card = document.createElement("div");

        card.className = "food-card";

        card.innerHTML = `
            <div class="food-icon">${food.icon}</div>

            <h3>${food.name}</h3>

            <p class="food-category">
                📂 Nhóm: ${food.categoryName}
            </p>

            <span class="food-status ${
                food.status === "safe"
                    ? "status-safe"
                    : "status-warning"
            }">
                ${food.statusText}
            </span>
        `;

        card.addEventListener("click", () => selectFood(food));

        foodGrid.appendChild(card);

    });

}

/* ================= CHỌN THỰC PHẨM ================= */

function selectFood(food) {

    selectedFood = food;

    aiEmpty.style.display = "none";

    aiContent.style.display = "block";

    analysisResult.style.display = "none";

    selectedIcon.textContent = food.icon;

    selectedName.textContent = food.name;

    document.getElementById("aiPanel").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}

/* ================= AI PHÂN TÍCH ================= */

analyzeBtn.addEventListener("click", () => {

    if (!selectedFood) return;

    analyzeBtn.style.display = "none";

    aiLoading.style.display = "block";

    analysisResult.style.display = "none";

    setTimeout(() => {

        aiLoading.style.display = "none";

        foodCategory.textContent =
            selectedFood.categoryName;

        freshnessInfo.textContent =
            selectedFood.freshness;

        storageInfo.textContent =
            selectedFood.storage;

        safetyInfo.textContent =
            selectedFood.safety;

        analysisResult.style.display = "grid";

        analyzeBtn.style.display = "inline-block";

    }, 1800);

});

/* ================= TÌM KIẾM ================= */

searchInput.addEventListener("input", displayFoods);

/* ================= BỘ LỌC ================= */

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        currentCategory =
            button.dataset.category;

        displayFoods();

    });

});

/* ================= KHỞI ĐỘNG ================= */

displayFoods();