// Lấy các phần tử trong giao diện
const food = document.getElementById("food");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const organInfo = document.getElementById("organInfo");
const organs = document.querySelectorAll(".organ");


// Danh sách các cơ quan theo thứ tự tiêu hóa
const digestiveJourney = [
    "mouth",
    "esophagus",
    "stomach",
    "liver",
    "gallbladder",
    "pancreas",
    "small-intestine",
    "large-intestine"
];


// Thông tin khoa học của từng cơ quan
const organData = {

    mouth: {
        name: "👄 Miệng",
        function: "Tiếp nhận và nghiền nhỏ thức ăn.",
        enzyme: "Amylase trong nước bọt.",
        process: "Tiêu hóa cơ học và bắt đầu tiêu hóa tinh bột."
    },

    esophagus: {
        name: "🔽 Thực quản",
        function: "Vận chuyển thức ăn xuống dạ dày.",
        enzyme: "Không tiết enzyme tiêu hóa chính.",
        process: "Thức ăn được đẩy xuống nhờ nhu động."
    },

    stomach: {
        name: "🫃 Dạ dày",
        function: "Chứa và nhào trộn thức ăn.",
        enzyme: "Pepsin và acid hydrochloric.",
        process: "Tiêu hóa một phần protein."
    },

    liver: {
        name: "🟤 Gan",
        function: "Sản xuất dịch mật.",
        enzyme: "Không tiết enzyme tiêu hóa.",
        process: "Dịch mật hỗ trợ nhũ tương hóa chất béo."
    },

    gallbladder: {
        name: "🟢 Túi mật",
        function: "Lưu trữ và cô đặc dịch mật.",
        enzyme: "Không có enzyme tiêu hóa.",
        process: "Đưa dịch mật vào ruột non."
    },

    pancreas: {
        name: "🟡 Tụy",
        function: "Tiết dịch tụy vào ruột non.",
        enzyme: "Amylase, trypsin và lipase.",
        process: "Tham gia tiêu hóa tinh bột, protein và chất béo."
    },

    "small-intestine": {
        name: "🌀 Ruột non",
        function: "Tiêu hóa hoàn toàn và hấp thụ chất dinh dưỡng.",
        enzyme: "Nhiều enzyme tiêu hóa.",
        process: "Chất dinh dưỡng được hấp thụ vào máu."
    },

    "large-intestine": {
        name: "🔵 Ruột già",
        function: "Hấp thụ phần lớn nước còn lại.",
        enzyme: "Không tiết enzyme tiêu hóa chính.",
        process: "Hình thành phân và đưa chất thải ra ngoài."
    }

};


// Biến điều khiển hành trình
let currentStep = 0;
let journeyTimer = null;
let isRunning = false;
let lessonCompleted = false;

// Hiển thị thông tin cơ quan
function showOrganInfo(organId) {

    const data = organData[organId];

    if (!data) {
        return;
    }

    organInfo.innerHTML = `

        <div class="info-box">

            <h3>${data.name}</h3>

            <div class="info-item">

                <strong>⚙️ Chức năng</strong>

                <p>${data.function}</p>

            </div>

            <div class="info-item">

                <strong>🧪 Enzyme</strong>

                <p>${data.enzyme}</p>

            </div>

            <div class="info-item">

                <strong>🔬 Quá trình tiêu hóa</strong>

                <p>${data.process}</p>

            </div>

        </div>

    `;

}


// Bấm vào từng cơ quan
organs.forEach(function (organ) {

    organ.addEventListener("click", function () {

        const organId = organ.getAttribute("data-organ");

        showOrganInfo(organId);

        // Xóa trạng thái active của các cơ quan khác
        organs.forEach(function (item) {
            item.classList.remove("active");
        });

        // Làm nổi bật cơ quan đang chọn
        organ.classList.add("active");

    });

});


// Cập nhật tiến trình
function updateProgress() {

    const percent = Math.round(
        (currentStep / digestiveJourney.length) * 100
    );

    progressFill.style.width = percent + "%";

    progressText.textContent = percent + "%";

}


// Di chuyển thức ăn qua từng cơ quan
function moveFood() {

    if (currentStep >= digestiveJourney.length) {

        clearInterval(journeyTimer);

        isRunning = false;

        startBtn.innerHTML = "✅ Đã hoàn thành";
        if (!lessonCompleted) {

        completeLesson();

        lessonCompleted = true;

        alert(
            "🎉 Chúc mừng!\nBạn đã hoàn thành Hành trình tiêu hóa!\n+1 bài học"
        );

    }

        return;
    }

    const organId = digestiveJourney[currentStep];

    const organ = document.querySelector(
        `[data-organ="${organId}"]`
    );

    // Xóa active cũ
    organs.forEach(function (item) {
        item.classList.remove("active");
    });

    // Đánh dấu cơ quan hiện tại
    organ.classList.add("active");

    // Hiển thị thông tin
    showOrganInfo(organId);

    // Tạo hiệu ứng thức ăn
    food.classList.remove("moving");

    void food.offsetWidth;

    food.classList.add("moving");

    // Cập nhật tiến trình
    currentStep++;

    updateProgress();

}


// Nút Bắt đầu
startBtn.addEventListener("click", function () {

    if (isRunning) {
        return;
    }

    if (currentStep >= digestiveJourney.length) {
        return;
    }

    isRunning = true;

    startBtn.innerHTML = "▶ Đang mô phỏng...";

    moveFood();

    journeyTimer = setInterval(moveFood, 2200);

});


// Nút Tạm dừng
pauseBtn.addEventListener("click", function () {

    clearInterval(journeyTimer);

    isRunning = false;

    startBtn.innerHTML = "▶ Tiếp tục";

});


// Nút Làm lại
resetBtn.addEventListener("click", function () {

    clearInterval(journeyTimer);

    currentStep = 0;

    isRunning = false;

    startBtn.innerHTML = "▶ Bắt đầu";

    progressFill.style.width = "0%";

    progressText.textContent = "0%";

    organs.forEach(function (organ) {
        organ.classList.remove("active");
    });

    organInfo.innerHTML = `

        <p>
            👆 Hãy bấm vào một cơ quan để khám phá
        </p>

    `;

});