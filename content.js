console.log("EXTENSÃO CARREGADA");

const script = document.createElement("script");

script.src = browser.runtime.getURL("inject.js");

document.documentElement.appendChild(script);

window.addEventListener("message", async (event) => {

    if (event.source !== window)
        return;

    if (event.data.type === "WA_AUDIO") {

        try {

            console.log("AUDIO RECEBIDO");

            const src = event.data.src;

            const response = await fetch(src);

            const blob = await response.blob();

            console.log(blob);

            const base64 = await blobToBase64(blob);

            console.log("ENVIANDO");

            const apiResponse = await fetch(
                "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=________________________",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        contents: [
                            {
                                parts: [
                                    {
                                        text:
                                            "Transcreva este áudio em português brasileiro."
                                    },
                                    {
                                        inline_data: {
                                            mime_type:
                                                "audio/ogg",
                                            data: base64
                                        }
                                    }
                                ]
                            }
                        ]
                    })
                }
            );

            const data = await apiResponse.json();
            console.log("STATUS:");
            console.log(apiResponse.status);

            console.log("DATA:");
            console.log(data);
            console.log(data);

            const text =
                data.candidates?.[0]
                ?.content?.parts?.[0]?.text;

            console.log("TRANSCRIÇÃO:");
            console.log(text);

            alert(text);

        } catch (e) {

            console.error(e);
        }
    }
});

function blobToBase64(blob) {

    return new Promise((resolve, reject) => {

        const reader = new FileReader();

        reader.onloadend = () => {

            const base64 =
                reader.result.split(",")[1];

            resolve(base64);
        };

        reader.onerror = reject;

        reader.readAsDataURL(blob);
    });
}