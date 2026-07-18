// ==========================================
// HỎI AI - AI NUTRITION LAB
// ==========================================

// ==========================================
// LẤY CÁC PHẦN TỬ HTML
// ==========================================

const questionInput = document.getElementById("questionInput");
const sendBtn = document.getElementById("sendBtn");
const chatMessages = document.getElementById("chatMessages");
const typingBox = document.getElementById("typingBox");
const suggestionButtons = document.querySelectorAll(".suggestion-btn");


// ==========================================
// GỬI CÂU HỎI BẰNG NÚT GỬI
// ==========================================

sendBtn.addEventListener("click", function () {
    sendQuestion();
});


// ==========================================
// NHẤN ENTER ĐỂ GỬI
// ==========================================

questionInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter" && !event.shiftKey) {

        event.preventDefault();

        sendQuestion();

    }

});


// ==========================================
// HÀM GỬI CÂU HỎI
// ==========================================

async function sendQuestion() {

    const question = questionInput.value.trim();


    // Kiểm tra câu hỏi
    if (!question) {

        alert("Bạn hãy nhập câu hỏi trước nhé! 😊");

        return;

    }


    // Hiển thị câu hỏi học sinh
    addUserMessage(question);


    // Xóa ô nhập
    questionInput.value = "";


    // Hiện AI đang trả lời
    typingBox.style.display = "flex";


    scrollToBottom();


    try {

        // Gửi câu hỏi đến server
        const response = await fetch("/api/ask-ai", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                question: question

            })

        });


        const data = await response.json();


        // Tắt hiệu ứng đang trả lời
        typingBox.style.display = "none";


        // Nếu có lỗi
        if (!response.ok || data.error) {

            addAIMessage(`

                ⚠️ <b>AI gặp lỗi</b>

                <br><br>

                ${data.error || "Không thể trả lời câu hỏi."}

            `);

            return;

        }


        // Hiển thị câu trả lời AI
        addAIMessage(formatAIAnswer(data.answer));


        scrollToBottom();


    } catch (error) {

        console.error(error);


        typingBox.style.display = "none";


        addAIMessage(`

            ⚠️ Không kết nối được với AI Nutrition Lab.

            <br><br>

            Vui lòng thử lại sau nhé!

        `);

    }

}


// ==========================================
// HIỂN THỊ CÂU HỎI HỌC SINH
// ==========================================

function addUserMessage(question) {

    const message = document.createElement("div");

    message.className = "message user-message";

    message.innerHTML = `

        <div class="message-avatar">

            👨‍🎓

        </div>


        <div class="message-content">

            <div class="message-name">

                Bạn

            </div>


            <div class="message-text">

                ${escapeHTML(question)}

            </div>

        </div>

    `;

    chatMessages.appendChild(message);

}


// ==========================================
// HIỂN THỊ CÂU TRẢ LỜI AI
// ==========================================

function addAIMessage(answer) {

    const message = document.createElement("div");

    message.className = "message ai-message";

    message.innerHTML = `

        <div class="message-avatar">

            🤖

        </div>


        <div class="message-content">

            <div class="message-name">

                AI Nutrition Lab

            </div>


            <div class="message-text">

                ${answer}

            </div>

        </div>

    `;

    chatMessages.appendChild(message);

}


// ==========================================
// ĐỊNH DẠNG CÂU TRẢ LỜI AI
// ==========================================

function formatAIAnswer(answer) {

    let result = answer;

    result = result.replace(/\n/g, "<br>");

    result = result.replace(

        /\*\*(.*?)\*\*/g,

        "<b>$1</b>"

    );

    return result;

}


// ==========================================
// XỬ LÝ CÂU HỎI GỢI Ý
// ==========================================

suggestionButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const question = button.querySelector(

            "span:nth-child(2)"

        ).textContent;


        questionInput.value = question;


        sendQuestion();

    });

});


// ==========================================
// CUỘN XUỐNG CUỐI KHUNG CHAT
// ==========================================

function scrollToBottom() {

    chatMessages.scrollTo({

        top: chatMessages.scrollHeight,

        behavior: "smooth"

    });

}


// ==========================================
// BẢO VỆ NỘI DUNG NGƯỜI DÙNG
// ==========================================

function escapeHTML(text) {

    const div = document.createElement("div");

    div.textContent = text;

    return div.innerHTML;

}