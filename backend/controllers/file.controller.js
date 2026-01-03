const axios = require("axios");

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;

exports.downloadFile = async (req, res) => {
  const { fileId } = req.params;

  try {
    // 1. Get file path from Telegram
    const tgRes = await axios.get(
      `https://api.telegram.org/bot${BOT_TOKEN}/getFile?file_id=${fileId}`
    );

    const filePath = tgRes.data.result.file_path;

    // 2. Download file from Telegram
    const fileUrl = `https://api.telegram.org/file/bot${BOT_TOKEN}/${filePath}`;

    const fileStream = await axios.get(fileUrl, {
      responseType: "stream",
    });

    // 3. Stream file to browser
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${filePath.split("/").pop()}"`
    );

    fileStream.data.pipe(res);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "File download failed" });
  }
};
