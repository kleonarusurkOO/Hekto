document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".form");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = form.querySelector(".name").value.trim();
    const email = form.querySelector(".email").value.trim();

    // Telegram API uchun kerakli ma’lumotlar
    const token = "8789132806:AAE2krSyru6NMC_rbDnpEZBoUbyYFwSSi2Y";
    const chat_id = "8197187931";
    const telegramUrl = `https://api.telegram.org/bot${token}/sendMessage`;

    const escapeHtml = (value) =>
      value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

    const text = `📩 <b>Yangi ariza!</b>\n👤 Ismi: <b>${escapeHtml(
      name,
    )}</b>\n📞 Email: <b>${escapeHtml(email)}</b>`;
    console.log(text);

    // API orqali yuborish
    fetch(telegramUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id,
        text,
        parse_mode: "HTML",
      }),
    })
      .then(async (response) => {
        if (response.ok) {
         iziToast.success({
    title: 'Muvaffaqiyatli',
    message: 'Siz xabar jonatingiz!',
});
          form.reset(); // Formani tozalash
        } else {
          const errorData = await response.json().catch(() => null);
          console.error("Telegram xatoligi:", errorData);
          iziToast.error({
    title: 'Error',
    message: 'Xatolik yuz berdi. Telegram botizni tekshiring',
});
        }
      })
      .catch((error) => {
        console.error("Xatolik:", error);
       iziToast.error({
    title: 'Error',
    message: 'Tarmoqda xatolik qaytarildi',
});
      });
  });
});
