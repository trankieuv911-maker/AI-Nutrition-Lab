const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());

app.use(express.json());

app.use(express.static(__dirname));


// ==========================================
// TRANG CHỦ
// ==========================================

app.get("/", (req, res) => {

    res.sendFile(path.join(__dirname, "index.html"));

});


// ==========================================
// API HỎI AI
// ==========================================

app.post("/api/ask-ai", async (req, res) => {

    try {

        const { question } = req.body;


        const response = await fetch(

            `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,

            {

                method: "POST",

                headers: {

                    "Content-Type": "application/json"

                },

                body: JSON.stringify({

                    systemInstruction: {

                        parts: [

                            {

                                text: `

Bạn là AI Nutrition Lab.

Bạn là trợ lý học tập dành cho học sinh lớp 8.

Hãy trả lời bằng tiếng Việt.

Chủ đề chính:

- Dinh dưỡng
- Các nhóm chất dinh dưỡng
- Tiêu hóa ở người
- Cơ thể người
- Bữa ăn hợp lí
- Thực phẩm an toàn
- Khoa học tự nhiên lớp 8

YÊU CẦU:

1. Giải thích dễ hiểu, phù hợp học sinh lớp 8.

2. Trả lời ngắn gọn, dễ hiểu.

3. Có thể sử dụng emoji phù hợp.

4. Nếu liên quan đến bài học, hãy giúp học sinh hiểu bản chất.

5. Không trả lời lan man.

6. Nếu câu hỏi không liên quan, hãy lịch sự hướng học sinh quay lại chủ đề học tập.

7. Không nói bạn là ChatGPT.

8. Tự xưng là AI Nutrition Lab.

`

                            }

                        ]

                    },


                    contents: [

                        {

                            parts: [

                                {

                                    text: question

                                }

                            ]

                        }

                    ]

                })

            }

        );


        const data = await response.json();


        if (data.error) {

            return res.status(500).json({

                error: data.error.message

            });

        }


        const answer =

            data.candidates?.[0]?.content?.parts?.[0]?.text;


        res.json({

            answer: answer || "AI chưa thể trả lời câu hỏi này."

        });


    } catch (error) {

        console.error(error);


        res.status(500).json({

            error: "Không thể kết nối với Gemini AI."

        });

    }

});


// ==========================================
// KHỞI ĐỘNG SERVER
// ==========================================

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {

    console.log(

        `AI Nutrition Lab đang chạy tại cổng ${PORT}`

    );

});