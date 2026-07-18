const startButton = document.getElementById("startButton");

const featureMessages = {
    food: "📷 Bạn đã chọn Khám phá thực phẩm!",
    digestive: "🫀 Hãy cùng khám phá hành trình tiêu hóa!",
    meal: "🍽️ Cùng thiết kế một bữa ăn thông minh nào!",
    safety: "🥗 Tìm hiểu cách lựa chọn thực phẩm an toàn!",
    ai: "🤖 AI Nutrition Lab sẵn sàng trả lời câu hỏi của bạn!",
    progress: "📊 Hãy theo dõi hành trình học tập của bạn!"
};

startButton.addEventListener("click", function () {
    startButton.textContent = "🚀 Đang bắt đầu...";
    
    setTimeout(function () {
        alert("🎉 Chào mừng bạn đến với AI Nutrition Lab!");
        startButton.textContent = "🚀 Bắt đầu khám phá";
    }, 700);
});

const featureCards = document.querySelectorAll(".feature-card");

featureCards.forEach(function (card) {
    card.addEventListener("click", function () {
        const feature = card.getAttribute("data-feature");

        alert(featureMessages[feature]);

        card.style.transform = "scale(0.96)";

        setTimeout(function () {
            card.style.transform = "";
        }, 200);
    });
});

window.addEventListener("load", function () {
    const cards = document.querySelectorAll(".feature-card");

    cards.forEach(function (card, index) {
        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";

        setTimeout(function () {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
            card.style.transition = "0.5s ease";
        }, index * 120);
    });
});