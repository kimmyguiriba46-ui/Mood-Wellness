import sqlite3
from flask import Flask, render_template, request, redirect, url_for
import datetime

app = Flask(__name__)
DATABASE = "data.db"


def get_db():
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn


# Create tables if not exists
def init_db():
    conn = get_db()
    conn.execute("""
        CREATE TABLE IF NOT EXISTS mood_entries (
              id INTEGER PRIMARY KEY AUTOINCREMENT,
            date TEXT,
            mood TEXT,
            sleep_hours REAL,
            water_glasses INTEGER,
            activity TEXT,
            stress_level INTEGER
        );
    """)
    conn.commit()
    conn.close()


@app.route("/", methods=["GET", "POST"])
def dashboard():
    today = datetime.date.today().strftime("%B %d, %Y")

    conn = get_db()

    # Get today's entry (if exists)
    cur = conn.execute("SELECT * FROM mood_entries WHERE date = ?", (today,))
    today_data = cur.fetchone()

    # Weekly summary
    cur = conn.execute("""
        SELECT date, mood FROM mood_entries 
        ORDER BY id DESC LIMIT 7
    """)
    weekly_data = cur.fetchall()

    return render_template("dashboard.html",
                           today=today,
                           today_data=today_data,
                           weekly_data=weekly_data)


@app.route("/submit", methods=["POST"])
def submit():
    today = datetime.date.today().strftime("%B %d, %Y")
    mood = request.form.get("mood")
    sleep = request.form.get("sleep")
    water = request.form.get("water")
    activity = request.form.get("activity")
    stress = request.form.get("stress")

    conn = get_db()

    # Insert
    conn.execute("""
        INSERT INTO mood_entries (date, mood, sleep_hours, water_glasses, activity, stress_level)
        VALUES (?, ?, ?, ?, ?, ?)
    """, (today, mood, sleep, water, activity, stress))
    conn.commit()
    conn.close()

    return redirect(url_for("dashboard"))


if __name__ == "__main__":
    init_db()
    app.run(debug=True)
