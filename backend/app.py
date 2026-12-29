
import os

from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
import psycopg

load_dotenv()

app = Flask(__name__)
CORS(app)


def get_db_connection():
    return psycopg.connect(
        host=os.getenv("DB_HOST", "localhost"),
        port=os.getenv("DB_PORT", "5432"),
        dbname=os.getenv("DB_NAME"),
        user=os.getenv("DB_USER"),
        password=os.getenv("DB_PASSWORD")
    )


@app.route("/api/health", methods=["GET"])
def health():
    try:
        with get_db_connection() as conn:
            conn.execute("SELECT 1")

        return jsonify({
            "status": "success",
            "message": "InterviewPrep API and database are connected."
        }), 200

    except Exception:
        app.logger.exception("Database health check failed")
        return jsonify({
            "status": "error",
            "message": "Database connection failed."
        }), 500


@app.route("/api/register", methods=["POST"])
def register_interest():
    data = request.get_json(silent=True) or {}

    name = data.get("name", "").strip()
    email = data.get("email", "").strip()
    target_role = data.get("role", "").strip()

    if not name or not email or not target_role:
        return jsonify({
            "status": "error",
            "message": "All fields are required."
        }), 400

    if len(name) < 2 or len(name) > 100:
        return jsonify({
            "status": "error",
            "message": "Name must contain between 2 and 100 characters."
        }), 400

    if len(email) > 255 or "@" not in email:
        return jsonify({
            "status": "error",
            "message": "Please provide a valid email address."
        }), 400

    allowed_roles = {
        "Software Developer",
        "Data Analyst",
        "Frontend Developer",
        "Backend Developer",
        "Other"
    }

    if target_role not in allowed_roles:
        return jsonify({
            "status": "error",
            "message": "Please select a valid target role."
        }), 400

    try:
        with get_db_connection() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    INSERT INTO interest_submissions
                        (name, email, target_role)
                    VALUES (%s, %s, %s)
                    RETURNING id, created_at
                    """,
                    (name, email, target_role)
                )

                record = cur.fetchone()

        return jsonify({
            "status": "success",
            "message": "Your interest has been registered successfully.",
            "id": record[0],
            "created_at": record[1].isoformat()
        }), 201

    except Exception:
        app.logger.exception("Registration failed")
        return jsonify({
            "status": "error",
            "message": "Unable to save your registration. Please try again."
        }), 500


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=False)
