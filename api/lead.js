/* ============================================================
   Отправка заявки с формы сайта в Telegram (Vercel Function).

   Настройка (один раз):
   1. Создайте бота у @BotFather в Telegram, скопируйте токен.
   2. Напишите своему боту любое сообщение (нажмите Start).
   3. Узнайте свой chat id — напишите боту @userinfobot.
   4. В Vercel: Project → Settings → Environment Variables добавьте
        TG_BOT_TOKEN = токен из шага 1
        TG_CHAT_ID   = число из шага 3
   5. Сделайте Redeploy проекта.
   ============================================================ */

"use strict";

const clean = (value, max = 300) =>
  String(value ?? "").replace(/\s+/g, " ").trim().slice(0, max);

/* Приводим телефон к виду +79250062525 — такие номера Telegram
   делает кликабельными (нажал — и сразу звонок). */
const formatPhone = (raw) => {
  const original = clean(raw, 30);
  let digits = original.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("8")) digits = "7" + digits.slice(1);
  if (digits.length === 10 && digits.startsWith("9")) digits = "7" + digits;
  if (digits.length >= 11) return "+" + digits;
  return original; /* слишком короткий/странный номер — оставляем как ввели */
};

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: "method_not_allowed" });
    return;
  }

  const token = process.env.TG_BOT_TOKEN;
  const chatId = process.env.TG_CHAT_ID;
  if (!token || !chatId) {
    res.status(503).json({ ok: false, error: "telegram_not_configured" });
    return;
  }

  const body = typeof req.body === "object" && req.body !== null ? req.body : {};

  /* Ловушка для спам-ботов: люди это поле не видят и не заполняют */
  if (clean(body.website)) {
    res.status(200).json({ ok: true });
    return;
  }

  const name = clean(body.name);
  const phone = formatPhone(body.phone);
  const email = clean(body.email, 100);
  const car = [clean(body.brand, 60), clean(body.model, 60)].filter(Boolean).join(" ");
  const comment = clean(body.comment, 1000);

  if (!name || !phone) {
    res.status(400).json({ ok: false, error: "name_and_phone_required" });
    return;
  }

  const lines = [
    "🔔 Новая заявка с сайта AutoDoc",
    "",
    `👤 Имя: ${name}`,
    `📞 Телефон: ${phone}`,
  ];
  if (email) lines.push(`✉️ Email: ${email}`);
  if (car) lines.push(`🚗 Авто: ${car}`);
  if (comment) lines.push(`💬 Комментарий: ${comment}`);

  try {
    const tgResponse = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: lines.join("\n") }),
    });
    const tgResult = await tgResponse.json().catch(() => ({}));

    if (!tgResponse.ok || !tgResult.ok) {
      res.status(502).json({ ok: false, error: "telegram_error" });
      return;
    }

    res.status(200).json({ ok: true });
  } catch {
    res.status(502).json({ ok: false, error: "network_error" });
  }
};

module.exports.formatPhone = formatPhone;
