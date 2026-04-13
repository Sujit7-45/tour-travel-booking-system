from flask import Flask, request, jsonify
from pymongo import MongoClient
from flask_cors import CORS
from datetime import datetime
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import re
import json
from pathlib import Path

app = Flask(__name__)
CORS(app)

# 🔐 Email Config
EMAIL_USER = "sujitpawar07102004@gmail.com"
EMAIL_PASS = "eeeqpjfhbhsjwpgj"   # Gmail App Password

# MongoDB
client = MongoClient("mongodb://localhost:27017/")
db = client["tours_db"]

users = db["users"]
bookings = db["bookings"]
enquiries = db["enquiries"]
chat = db["chat"]
TOURS_FILE = Path(__file__).resolve().parent / "tours_data.json"


def is_valid_email(email):
    if not email:
        return False
    return re.match(r"^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$", email) is not None


def is_valid_mobile(mobile):
    if not mobile:
        return False
    normalized = re.sub(r"\D", "", mobile)
    # Supports 10-digit local or 12-digit with 91 country code
    if len(normalized) == 12 and normalized.startswith("91"):
        normalized = normalized[2:]
    return len(normalized) == 10 and normalized[0] in "6789"


def is_strong_password(password):
    if not password:
        return False
    if len(password) < 8:
        return False
    return (
        re.search(r"[A-Z]", password)
        and re.search(r"[a-z]", password)
        and re.search(r"\d", password)
        and re.search(r"[^A-Za-z0-9]", password)
    ) is not None


DESTINATION_LABELS = {
    "himachal-pradesh": "Himachal Pradesh",
    "kerala": "Kerala",
    "rajasthan": "Rajasthan",
    "sikkim-darjeeling": "Sikkim & Darjeeling",
    "andaman-nicobar": "Andaman & Nicobar",
    "uttar-pradesh": "Uttar Pradesh",
    "gujarat": "Gujarat",
    "nainital-mussoorie-corbett": "Nainital-Mussoorie",
    "north-east": "North East",
    "goa": "Goa",
    "leh-ladakh": "Leh-Ladakh",
    "jammu-kashmir": "Jammu & Kashmir",
    "tamil-nadu": "Tamil Nadu",
    "maharashtra": "Maharashtra",
}


def load_tours():
    try:
        return json.loads(TOURS_FILE.read_text(encoding="utf-8"))
    except Exception:
        return []


def format_inr(n):
    n = int(n)
    if n >= 1000:
        thousands = n // 1000
        rest = n % 1000
        return f"{thousands},{str(rest).zfill(3)}" if rest else f"{thousands},000"
    return str(n)


def build_chat_reply(user_message):
    text = (user_message or "").strip()
    lower = text.lower()
    tours = load_tours()


    if "how to book a tour" in lower or "how to book tour" in lower:
        return (
          "You can call us on 1800 313 5555, email travel@world.com, or visit our office.\n"
          " Choose your preferred India tour, select departure city and date, and complete the booking online or with our team."
        )
    if "hi" in lower or "hello" in lower:
        return (
           "Hi there! 👋 I'm your Tours & Travels assistant.\n"
           " I can help you find tour packages, answer FAQs, and assist with bookings." 
           #"Try asking about family tour packages, budget-friendly options, or popular destinations!"
        )

    if "how to login" in lower or "how do i login" in lower:
        return (
            "To login:\n"
            "1) Click Login in the top-right.\n"
            "2) Enter your registered email/mobile and password.\n"
            "3) After login, your profile name appears with Logout option."
        )

    if "how to register" in lower or "how do i register" in lower:
        return (
            "To register:\n"
            "1) Click Register in the top-right.\n"
            "2) Fill in your details (name, email, mobile, password).\n"
            "3) Verify your email and mobile number."
        )
        
    
    if "cancellation policy" in lower:
        return (
            "Cancellation policy:\n"
            "• Cancellation charges depend on how close the cancellation is to departure.\n"
            "• Non-refundable/promotional components may not be refundable.\n"
            "• For exact charges on your booking, contact support at 1800 313 5555."
        )

    if "payment method" in lower or "payment methods" in lower:
        return (
            "Payment methods:\n"
            "• UPI\n"
            "• Debit/Credit Cards\n"
            "• Net Banking\n"
            "• Supported EMI options (where available)"
        )

    if (
        "family tour package" in lower
        or "family tour packages" in lower
        or "family packages" in lower
    ):
        family_destinations = {"goa", "kerala", "rajasthan", "himachal-pradesh", "andaman-nicobar"}
        picks = [
            t for t in tours
            if t.get("destination") in family_destinations and int(t.get("days", 0)) <= 8
        ]
        picks.sort(key=lambda x: int(x.get("price", 0)))
        picks = picks[:6]
        if not picks:
            return "I couldn't find family tour packages right now. Please browse packages.html."
        lines = ["Family tour packages you can consider:"]
        for t in picks:
            lines.append(
                f"• {t['name']} ({t['days']} days) - ₹{format_inr(t['price'])} - tour-detail.html?tour={t['slug']}"
            )
        return "\n".join(lines)

    if (
        "budget-friendly tour package" in lower
        or "budget friendly tour package" in lower
        or "budget-friendly tour packages" in lower
        or "budget friendly tour packages" in lower
    ):
        picks = sorted(tours, key=lambda x: int(x.get("price", 0)))[:8]
        if not picks:
            return "I couldn't find budget-friendly packages right now. Please browse packages.html."
        lines = ["Budget-friendly tour packages (lowest starting prices):"]
        for t in picks:
            lines.append(
                f"• {t['name']} - ₹{format_inr(t['price'])} - tour-detail.html?tour={t['slug']}"
            )
        return "\n".join(lines)

    if "popular tourist destinations" in lower:
        counts = {}
        for t in tours:
            d = t.get("destination")
            counts[d] = counts.get(d, 0) + 1
        ranked = sorted(counts.items(), key=lambda x: x[1], reverse=True)[:6]
        if not ranked:
            return "I couldn't list destinations right now. Please browse destinations.html."
        lines = ["Popular tourist destinations from our current tour catalog:"]
        for d, c in ranked:
            label = DESTINATION_LABELS.get(d, d.replace("-", " ").title())
            lines.append(f"• {label} ({c} packages)")
        lines.append("You can open destinations.html or ask for packages in any destination.")
        return "\n".join(lines)

    return (
        # "I can help with:\n"
        # "1. Family tour packages\n"
        # "2. Budget-friendly tour packages\n"
        # "3. Popular tourist destinations\n"
        # "4. Booking help and FAQs\n\n"
        # "Try one of the quick question buttons."
        "Please ask a specific question as we suggest above or  You can call to Customer care no. 1800 313 5555 \n"
    )

# ================= REGISTER =================
@app.route('/register', methods=['POST'])
def register():

    data = request.get_json()

    username = (data.get("username") or "").strip()
    email = (data.get("email") or "").strip().lower()
    mobile = (data.get("mobile") or "").strip()
    password = data.get("password") or ""

    if len(username) < 2:
        return jsonify({"message": "Full name must be at least 2 characters"}), 400
    if not is_valid_email(email):
        return jsonify({"message": "Please enter a valid email"}), 400
    if not is_valid_mobile(mobile):
        return jsonify({"message": "Please enter a valid mobile number"}), 400
    if not is_strong_password(password):
        return jsonify({
            "message": "Password must be 8+ chars and include uppercase, lowercase, number and special character"
        }), 400

    # Check if user already exists
    if users.find_one({"$or": [{"email": email}, {"mobile": mobile}]}):
        return jsonify({
            "message": "User already exists with this email or mobile"
        }), 400

    # Insert user
    users.insert_one({
        "username": username,
        "email": email,
        "mobile": mobile,
        "password": password,
        "createdAt": datetime.utcnow()
    })

    return jsonify({
        "message": "Registration successful",
        "username": username,
        "email": email,
        "mobile": mobile,
        "name": username
    }), 201


# ================= LOGIN =================
@app.route('/login', methods=['POST'])
def login():

    data = request.get_json()

    identifier = (data.get("identifier") or data.get("email") or "").strip()
    password = data.get("password") or ""

    if not identifier or not password:
        return jsonify({"message": "Email/mobile and password are required"}), 400

    user = users.find_one({
        "$or": [
            {"email": identifier.lower()},
            {"mobile": identifier}
        ],
        "password": password
    })

    if user:
        return jsonify({
            "message": "Login successful",
            "username": user["username"],
            "email": user["email"],
            "mobile": user.get("mobile", ""),
            # convenience alias so existing frontend code using user.name works
            "name": user["username"],
        }), 200

    else:
        return jsonify({
            "message": "Invalid email or password"
        }), 401


@app.route('/quick-enquiry', methods=['POST'])
def quick_enquiry():
    data = request.get_json(silent=True) or {}

    name = (data.get("name") or "").strip()
    email = (data.get("email") or "").strip().lower()
    mobile = (data.get("mobile") or "").strip()

    if len(name) < 2:
        return jsonify({"message": "Please enter a valid full name"}), 400
    if not is_valid_email(email):
        return jsonify({"message": "Please enter a valid email"}), 400
    if not is_valid_mobile(mobile):
        return jsonify({"message": "Please enter a valid mobile number"}), 400

    reg_user = users.find_one({"email": email})
    if not reg_user:
        return jsonify({"message": "Only registered users can submit enquiry"}), 403

    result = enquiries.insert_one({
        "name": name,
        "email": email,
        "mobile": mobile,
        "username": reg_user.get("username"),
        "createdAt": datetime.utcnow()
    })

    return jsonify({
        "message": "Enquiry submitted successfully",
        "enquiryId": str(result.inserted_id)
    }), 201


# ================= CHATBOT =================
@app.route('/chat', methods=['POST'])
def chat_message():
    data = request.get_json(silent=True) or {}
    user_message = (data.get("message") or "").strip()
    if not user_message:
        return jsonify({"message": "message is required"}), 400

    reply = build_chat_reply(user_message)
    chat.insert_one({
        "user": user_message,
        "bot": reply,
        "createdAt": datetime.utcnow()
    })
    return jsonify({"reply": reply}), 200


# ================= EMAIL FUNCTION =================
def send_booking_email(
        to_email,
        customer_name,
        tour_name,
        num_guests,
        travel_date,
        total_price):

    subject = "🎉 Booking Confirmation - Tours & Travels"

    body = f"""
Hello {customer_name},

Your booking is successfully submitted! 🎉

📍 Tour: {tour_name}
👥 Guests: {num_guests}
📅 Travel Date: {travel_date}
💰 Total Price: ₹{total_price}

Our team will contact you shortly.

Thank you for choosing us!

Regards,
Tours & Travels Team
"""

    msg = MIMEMultipart()
    msg['From'] = EMAIL_USER
    msg['To'] = to_email
    msg['Subject'] = subject

    msg.attach(MIMEText(body, 'plain'))

    try:
        server = smtplib.SMTP('smtp.gmail.com', 587)
        server.starttls()
        server.login(EMAIL_USER, EMAIL_PASS)
        server.send_message(msg)
        server.quit()

        print("✅ Email sent successfully")

    except Exception as e:
        print("❌ Email error:", e)


# ================= BOOK TOUR =================
@app.route('/book-tour', methods=['POST'])
def book_tour():

    data = request.get_json(silent=True) or {}

    tour_name = data.get('tourName')
    num_guests = int(data.get('numGuests', 1))
    price_per_person = int(data.get('price', 0))
    travel_date = data.get('travelDate')

    customer_name = data.get('customerName')
    email = data.get('email')
    phone = data.get('phone')

    if not customer_name or len(customer_name.strip()) < 2:
        return jsonify({"message": "Please enter a valid full name"}), 400
    if not is_valid_email((email or "").strip().lower()):
        return jsonify({"message": "Please enter a valid email"}), 400
    if not is_valid_mobile((phone or "").strip()):
        return jsonify({"message": "Please enter a valid mobile number"}), 400

    # ✅ Calculate total price
    total_price = num_guests * price_per_person

    booking_doc = {
        "tourName": tour_name,
        "numGuests": num_guests,
        "pricePerPerson": price_per_person,
        "totalPrice": total_price,
        "travelDate": travel_date,
        "customerName": customer_name,
        "email": email,
        "phone": phone,
        "createdAt": datetime.utcnow()
    }

    result = bookings.insert_one(booking_doc)

    # ✅ Send email
    send_booking_email(
        email,
        customer_name,
        tour_name,
        num_guests,
        travel_date,
        total_price
    )

    return jsonify({
        "message": "Booking successful & email sent",
        "totalPrice": total_price,
        "bookingId": str(result.inserted_id)
    }), 201


# ================= RUN =================
if __name__ == "__main__":
    app.run(debug=True)