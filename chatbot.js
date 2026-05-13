// script.js - النسخة السريعة والواضحة
const sendBtn = document.getElementById("send-btn");
const userInputField = document.getElementById("user-input");
const chatBox = document.getElementById("chat-box");

const OPENROUTER_API_KEY = ""; // حط مفتاحك

// استخدم نموذج سريع
const ACTIVE_MODEL = "google/gemini-flash-1.5:free"; // سريع جداً

// دالة بسيطة لكشف اللغة
function detectLanguage(text) {
    const arabicChars = (text.match(/[\u0600-\u06FF]/g) || []).length;
    return arabicChars > 2 ? "arabic" : "english";
}

sendBtn.addEventListener("click", async () => {
    const userInput = userInputField.value;
    
    if (!userInput.trim()) return;

    chatBox.innerHTML += `<p><strong>You:</strong> ${userInput}</p>`;
    userInputField.value = "";

    const loadingMsg = document.createElement("p");
    loadingMsg.innerHTML = "<strong>AI:</strong> <em>✍️ بكتب...</em>";
    loadingMsg.style.color = "#888";
    chatBox.appendChild(loadingMsg);
    chatBox.scrollTop = chatBox.scrollHeight;

    const language = detectLanguage(userInput);
    
    // 🎯 الـ prompt الجديد: قصير وسريع وواضح
    let systemPrompt = "";
    if (language === "arabic") {
        systemPrompt = `أنت مساعد ودود ومختصر. 
قواعدك:
1. جاوب بالعربية البسيطة والواضحة
2. اجعل إجاباتك قصيرة (حد أقصى 3-4 جمل)
3. استخدم أمثلة بسيطة ومفهومة
4. لا تكرر المعلومات
5. تجنب المصطلحات المعقدة بدون شرحها`;
    } else {
        systemPrompt = `You are a friendly and concise assistant.
Rules:
1. Give short, clear answers (max 3-4 sentences)
2. Use simple examples
3. Don't repeat information
4. Avoid complex jargon without explanation`;
    }

    try {
        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
                "HTTP-Referer": window.location.href,
                "X-Title": "CodeNova AI"
            },
            body: JSON.stringify({
                "model": "openrouter/free",
                "messages": [
                    {"role": "system", "content": systemPrompt},
                    {"role": "user", "content": userInput}
                ],
                "max_tokens": 300,  // 🚀 يخلي الرد قصير وسريع
                "temperature": 0.7   // يخلي الرد طبيعي مش عشوائي
            })
        });

        loadingMsg.remove();

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error?.message || `خطأ ${response.status}`);
        }

        const data = await response.json();
        let aiReply = data.choices[0].message.content;
        
        // تنظيف الرد من الطول الزائد
        if (aiReply.length > 800) {
            aiReply = aiReply.substring(0, 800) + "...";
        }
        
        chatBox.innerHTML += `<p><strong>🤖 AI:</strong> ${aiReply}</p>`;

    } catch (error) {
        loadingMsg.remove();
        console.error("Error:", error);
        chatBox.innerHTML += `<p style="color:red;"><strong>❌ خطأ:</strong> ${error.message}</p>`;
    }
    
    chatBox.scrollTop = chatBox.scrollHeight;
});

