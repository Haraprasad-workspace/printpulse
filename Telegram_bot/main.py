from telegram import Update, ReplyKeyboardMarkup
from telegram.ext import (
    ApplicationBuilder,
    CommandHandler,
    MessageHandler,
    ContextTypes,
    filters,
)
from dotenv import load_dotenv
import os
import requests

# ---------------- ENV ----------------
load_dotenv()
BOT_TOKEN = os.getenv("BOT_TOKEN")
BACKEND_URL = os.getenv("BACKEND_URL")

# ---------------- USER STATE ----------------
verified_users = {}      # chat_id -> cid
pending_orders = {}     # chat_id -> { shopId, files }

# ---------------- START ----------------
async def start(update: Update, context: ContextTypes.DEFAULT_TYPE):
    chat_id = update.message.chat_id

    # Reset state on /start
    verified_users.pop(chat_id, None)
    pending_orders.pop(chat_id, None)

    await update.message.reply_text(
        "👋 Welcome to PrintPulse!\n\n"
        "Please enter your *CID* to continue:",
        parse_mode="Markdown"
    )

# ---------------- CID VERIFICATION ----------------
async def verify_cid(update: Update, context: ContextTypes.DEFAULT_TYPE):
    chat_id = update.message.chat_id
    cid = update.message.text.strip()

    response = requests.post(
        f"{BACKEND_URL}/api/bot/verify-cid",
        json={"cid": cid}
    )

    if response.status_code != 200:
        await update.message.reply_text("❌ Invalid CID. Please try again.")
        return

    verified_users[chat_id] = cid

    keyboard = [
        ["🆕 New Order"],
        ["📜 Previous Orders"]
    ]

    await update.message.reply_text(
        "✅ CID verified!\nWhat would you like to do?",
        reply_markup=ReplyKeyboardMarkup(keyboard, resize_keyboard=True)
    )

# ---------------- MENU HANDLER ----------------
async def menu_handler(update: Update, context: ContextTypes.DEFAULT_TYPE):
    chat_id = update.message.chat_id
    text = update.message.text

    if text == "🆕 New Order":
        shops = requests.get(f"{BACKEND_URL}/api/shops").json()

        keyboard = [[shop["name"]] for shop in shops]
        pending_orders[chat_id] = {"files": []}

        await update.message.reply_text(
            "🏪 Select a shop:",
            reply_markup=ReplyKeyboardMarkup(keyboard, resize_keyboard=True)
        )

    elif text == "📜 Previous Orders":
        await update.message.reply_text(
            "📜 Previous orders will be available in the website dashboard."
        )

# ---------------- SHOP SELECTION ----------------
async def select_shop(update: Update, context: ContextTypes.DEFAULT_TYPE):
    chat_id = update.message.chat_id
    shop_name = update.message.text

    shops = requests.get(f"{BACKEND_URL}/api/shops").json()
    shop = next((s for s in shops if s["name"] == shop_name), None)

    if not shop:
        await update.message.reply_text("❌ Invalid shop selection.")
        return

    pending_orders[chat_id]["shopId"] = shop["_id"]

    await update.message.reply_text(
        "📂 Upload files (PDF / DOCX / images).\n"
        "Send /done_upload when finished."
    )

# ---------------- FILE HANDLER ----------------
async def handle_files(update: Update, context: ContextTypes.DEFAULT_TYPE):
    chat_id = update.message.chat_id

    if chat_id not in pending_orders:
        return

    if update.message.document:
        file = update.message.document
        file_type = file.mime_type
        file_id = file.file_id
    elif update.message.photo:
        file = update.message.photo[-1]
        file_type = "image"
        file_id = file.file_id
    else:
        return

    pending_orders[chat_id]["files"].append({
        "fileType": file_type,
        "telegramFileId": file_id
    })

    await update.message.reply_text("📎 File added.")

# ---------------- DONE UPLOAD ----------------
async def done_upload(update: Update, context: ContextTypes.DEFAULT_TYPE):
    chat_id = update.message.chat_id

    if chat_id not in pending_orders:
        await update.message.reply_text("❗ No active order found.")
        return

    order = pending_orders.pop(chat_id)

    response = requests.post(
        f"{BACKEND_URL}/api/orders",
        json={
            "cid": verified_users[chat_id],
            "shopId": order["shopId"],
            "files": order["files"]
        }
    )

    data = response.json()

    await update.message.reply_text(
        f"✅ Order placed successfully!\n\n"
        f"🧾 Queue Number: {data['queueNo']}\n"
        f"⏳ Please wait for confirmation."
    )

# ---------------- TEXT ROUTER (FIX) ----------------
async def text_router(update: Update, context: ContextTypes.DEFAULT_TYPE):
    chat_id = update.message.chat_id
    text = update.message.text

    # Step 1: CID verification
    if chat_id not in verified_users:
        await verify_cid(update, context)
        return

    # Step 2: Menu options
    if text in ["🆕 New Order", "📜 Previous Orders"]:
        await menu_handler(update, context)
        return

    # Step 3: Shop selection
    if chat_id in pending_orders and "shopId" not in pending_orders[chat_id]:
        await select_shop(update, context)
        return

# ---------------- MAIN ----------------
def main():
    app = ApplicationBuilder().token(BOT_TOKEN).build()

    app.add_handler(CommandHandler("start", start))
    app.add_handler(CommandHandler("done_upload", done_upload))

    # Single text router (IMPORTANT)
    app.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND, text_router))

    # File uploads
    app.add_handler(
        MessageHandler(filters.Document.ALL | filters.PHOTO, handle_files)
    )

    print("🤖 Telegram bot connected to backend...")
    app.run_polling()

if __name__ == "__main__":
    main()
