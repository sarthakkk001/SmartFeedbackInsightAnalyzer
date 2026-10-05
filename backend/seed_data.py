import os
import random
import datetime
from werkzeug.security import generate_password_hash
import db
from model import analyze_feedback

# Department definitions strictly limited to:
# AIML, AIDS, CSE, CSE(DS), ME, EE, E&TC, CE
DEPARTMENTS = ["AIML", "AIDS", "CSE", "CSE(DS)", "ME", "EE", "E&TC", "CE"]

# Admin Account
ADMIN_USER = {
    "name": "Dr. Sarthak Chaudhari",
    "email": "admin@college.edu",
    "role": "Admin",
    "department": "Administration",
    "password": "admin123"
}

# Faculty / Department Admins (one dedicated admin for each of the 8 departments)
FACULTY_USERS = [
    {"name": "Prof. Rajesh Sharma", "email": "faculty.aiml@college.edu", "role": "Faculty", "department": "AIML", "password": "faculty123"},
    {"name": "Prof. Priya Nair", "email": "faculty.aids@college.edu", "role": "Faculty", "department": "AIDS", "password": "faculty123"},
    {"name": "Prof. Angela Ray", "email": "faculty.cse@college.edu", "role": "Faculty", "department": "CSE", "password": "faculty123"},
    {"name": "Prof. Vikram Joshi", "email": "faculty.cseds@college.edu", "role": "Faculty", "department": "CSE(DS)", "password": "faculty123"},
    {"name": "Prof. Amit Kulkarni", "email": "faculty.me@college.edu", "role": "Faculty", "department": "ME", "password": "faculty123"},
    {"name": "Prof. Sunita Deshmukh", "email": "faculty.ee@college.edu", "role": "Faculty", "department": "EE", "password": "faculty123"},
    {"name": "Prof. Sandeep Verma", "email": "faculty.entc@college.edu", "role": "Faculty", "department": "E&TC", "password": "faculty123"},
    {"name": "Prof. Ramesh Patil", "email": "faculty.ce@college.edu", "role": "Faculty", "department": "CE", "password": "faculty123"}
]

# Student Accounts distributed across all 8 departments
STUDENTS = [
    # AIML
    {"name": "Aarav Mehta", "email": "aarav.aiml@college.edu", "role": "Student", "department": "AIML", "password": "student123", "status": "Active"},
    {"name": "Sneha Sinha", "email": "sneha.aiml@college.edu", "role": "Student", "department": "AIML", "password": "student123", "status": "Active"},
    # AIDS
    {"name": "Tanvi Deshmukh", "email": "tanvi.aids@college.edu", "role": "Student", "department": "AIDS", "password": "student123", "status": "Active"},
    {"name": "Sameer Khan", "email": "sameer.aids@college.edu", "role": "Student", "department": "AIDS", "password": "student123", "status": "Active"},
    # CSE
    {"name": "Rohit Kumar", "email": "rohit@college.edu", "role": "Student", "department": "CSE", "password": "student123", "status": "Active"},
    {"name": "Ananya Sharma", "email": "ananya.cse@college.edu", "role": "Student", "department": "CSE", "password": "student123", "status": "Active"},
    {"name": "Devansh Gupta", "email": "devansh.cse@college.edu", "role": "Student", "department": "CSE", "password": "student123", "status": "Active"},
    # CSE(DS)
    {"name": "Kavya Iyer", "email": "kavya.cseds@college.edu", "role": "Student", "department": "CSE(DS)", "password": "student123", "status": "Active"},
    {"name": "Rohan Kulkarni", "email": "rohan.cseds@college.edu", "role": "Student", "department": "CSE(DS)", "password": "student123", "status": "Active"},
    # ME
    {"name": "Rahul Verma", "email": "rahul.me@college.edu", "role": "Student", "department": "ME", "password": "student123", "status": "Active"},
    {"name": "Karthik Menon", "email": "karthik.me@college.edu", "role": "Student", "department": "ME", "password": "student123", "status": "Active"},
    {"name": "Manish Pandey", "email": "manish.me@college.edu", "role": "Student", "department": "ME", "password": "student123", "status": "Active"},
    # EE
    {"name": "Arjun Singhania", "email": "arjun.ee@college.edu", "role": "Student", "department": "EE", "password": "student123", "status": "Active"},
    {"name": "Vikramaditya Rao", "email": "vikram.ee@college.edu", "role": "Student", "department": "EE", "password": "student123", "status": "Active"},
    # E&TC
    {"name": "Neha Reddy", "email": "neha.entc@college.edu", "role": "Student", "department": "E&TC", "password": "student123", "status": "Active"},
    {"name": "Priya Patel", "email": "priya.entc@college.edu", "role": "Student", "department": "E&TC", "password": "student123", "status": "Active"},
    # CE
    {"name": "Pooja Sharma", "email": "pooja.ce@college.edu", "role": "Student", "department": "CE", "password": "student123", "status": "Active"},
    {"name": "Aditya Nair", "email": "aditya.ce@college.edu", "role": "Student", "department": "CE", "password": "student123", "status": "Active"},
    {"name": "Swati Nair", "email": "swati.ce@college.edu", "role": "Student", "department": "CE", "password": "student123", "status": "Active"},
]

# Realistic feedback for each department
FEEDBACK_ITEMS = [
    # AIML Department
    {
        "student_email": "aarav.aiml@college.edu",
        "department": "AIML",
        "category": "Faculty",
        "rating": 5,
        "text": "Prof. Rajesh Sharma explains deep learning architectures and neural networks with amazing clarity and practical PyTorch demonstrations."
    },
    {
        "student_email": "sneha.aiml@college.edu",
        "department": "AIML",
        "category": "Infrastructure",
        "rating": 2,
        "text": "The AI GPU workstation cluster in Lab 4 frequently experiences CUDA driver crashes during model training sessions. Needs maintenance."
    },
    {
        "student_email": "aarav.aiml@college.edu",
        "department": "AIML",
        "category": "Academics",
        "rating": 4,
        "text": "The Natural Language Processing elective curriculum is cutting-edge. We got to build transformer-based pipelines."
    },
    {
        "student_email": "sneha.aiml@college.edu",
        "department": "AIML",
        "category": "Campus Services",
        "rating": 3,
        "text": "Hackathon organizing committee did a decent job, but snack arrangements and Wi-Fi speed during overnight coding could be improved."
    },

    # AIDS Department
    {
        "student_email": "tanvi.aids@college.edu",
        "department": "AIDS",
        "category": "Faculty",
        "rating": 5,
        "text": "Prof. Priya Nair provides great mentorship for big data analytics projects. She connects academic theory directly with industry cases."
    },
    {
        "student_email": "sameer.aids@college.edu",
        "department": "AIDS",
        "category": "Infrastructure",
        "rating": 2,
        "text": "Data science lab systems need more RAM. Running distributed Spark tasks causes the machines to freeze frequently."
    },
    {
        "student_email": "tanvi.aids@college.edu",
        "department": "AIDS",
        "category": "Academics",
        "rating": 4,
        "text": "Thorough coverage of statistical modeling, data visualization, and cloud ML pipelines. Very beneficial for internships."
    },

    # CSE Department
    {
        "student_email": "rohit@college.edu",
        "department": "CSE",
        "category": "Faculty",
        "rating": 5,
        "text": "Prof. Angela Ray is fantastic at explaining algorithmic complexity, data structures, and dynamic programming concepts."
    },
    {
        "student_email": "ananya.cse@college.edu",
        "department": "CSE",
        "category": "Academics",
        "rating": 5,
        "text": "The full-stack web development coursework and GitHub-based lab reviews provide immense hands-on engineering exposure."
    },
    {
        "student_email": "devansh.cse@college.edu",
        "department": "CSE",
        "category": "Facilities",
        "rating": 2,
        "text": "Wi-Fi in CSE block B keeps disconnecting during online assessment tests. Projector in Room 204 has dim bulb."
    },
    {
        "student_email": "rohit@college.edu",
        "department": "CSE",
        "category": "Campus Services",
        "rating": 4,
        "text": "Campus placement drive support and mock coding technical interviews organized by CSE faculty were very effective."
    },

    # CSE(DS) Department
    {
        "student_email": "kavya.cseds@college.edu",
        "department": "CSE(DS)",
        "category": "Faculty",
        "rating": 5,
        "text": "Prof. Vikram Joshi gives insightful lectures on predictive analytics and predictive data modeling with real datasets."
    },
    {
        "student_email": "rohan.cseds@college.edu",
        "department": "CSE(DS)",
        "category": "Academics",
        "rating": 4,
        "text": "Curriculum focuses well on both core computer engineering and specialized data science topics like MongoDB and Tableau."
    },
    {
        "student_email": "kavya.cseds@college.edu",
        "department": "CSE(DS)",
        "category": "Facilities",
        "rating": 2,
        "text": "Central library needs more physical copies and digital licenses of modern data mining and database system books."
    },

    # ME Department
    {
        "student_email": "rahul.me@college.edu",
        "department": "ME",
        "category": "Faculty",
        "rating": 4,
        "text": "Prof. Amit Kulkarni makes thermodynamics and fluid dynamics engaging with practical workshop demonstrations."
    },
    {
        "student_email": "karthik.me@college.edu",
        "department": "ME",
        "category": "Infrastructure",
        "rating": 1,
        "text": "The CNC milling machine in the mechanical workshop has been broken for 3 weeks. Students cannot complete manufacturing practicals."
    },
    {
        "student_email": "manish.me@college.edu",
        "department": "ME",
        "category": "Academics",
        "rating": 4,
        "text": "CAD/CAM and ANSYS simulation software tutorials are very helpful for mechanical design projects."
    },
    {
        "student_email": "rahul.me@college.edu",
        "department": "ME",
        "category": "Campus Services",
        "rating": 3,
        "text": "Workshop safety equipment is provided, but exhaust fans in the foundry section require servicing."
    },

    # EE Department
    {
        "student_email": "arjun.ee@college.edu",
        "department": "EE",
        "category": "Faculty",
        "rating": 5,
        "text": "Prof. Sunita Deshmukh provides excellent project guidance for power electronics and renewable micro-grid setups."
    },
    {
        "student_email": "vikram.ee@college.edu",
        "department": "EE",
        "category": "Infrastructure",
        "rating": 2,
        "text": "Several digital multimeters and power supplies in the electrical circuits lab are faulty and show inaccurate readings."
    },
    {
        "student_email": "arjun.ee@college.edu",
        "department": "EE",
        "category": "Academics",
        "rating": 4,
        "text": "Control systems and electrical machines practicals are well synchronized with university syllabus."
    },

    # E&TC Department
    {
        "student_email": "neha.entc@college.edu",
        "department": "E&TC",
        "category": "Faculty",
        "rating": 5,
        "text": "Prof. Sandeep Verma explains wireless communications and signal processing concepts with exceptional clarity."
    },
    {
        "student_email": "priya.entc@college.edu",
        "department": "E&TC",
        "category": "Infrastructure",
        "rating": 2,
        "text": "Digital storage oscilloscopes in the communication lab are insufficient for the entire batch. Students have to share."
    },
    {
        "student_email": "neha.entc@college.edu",
        "department": "E&TC",
        "category": "Academics",
        "rating": 4,
        "text": "Embedded systems lab using ARM cortex microcontrollers was very practical and exciting to learn."
    },

    # CE Department
    {
        "student_email": "pooja.ce@college.edu",
        "department": "CE",
        "category": "Faculty",
        "rating": 5,
        "text": "Prof. Ramesh Patil gives very constructive feedback on structural analysis drawings and concrete lab tests."
    },
    {
        "student_email": "aditya.ce@college.edu",
        "department": "CE",
        "category": "Facilities",
        "rating": 2,
        "text": "Total station surveying equipment calibration is overdue. Field practicals get delayed due to equipment discrepancies."
    },
    {
        "student_email": "swati.ce@college.edu",
        "department": "CE",
        "category": "Academics",
        "rating": 4,
        "text": "Geotechnical engineering and transportation design courses provide solid foundation for civil engineering exams."
    },
    {
        "student_email": "pooja.ce@college.edu",
        "department": "CE",
        "category": "Campus Services",
        "rating": 3,
        "text": "Survey site visit transportation arrangements were okay, but hydration and safety helmets should be better arranged."
    }
]

def seed_database():
    print("=" * 60)
    print("SEEDING SMART FEEDBACK INSIGHT ANALYZER DATABASE")
    print(f"Allowed Departments: {', '.join(DEPARTMENTS)}")
    print("=" * 60)

    # Clean existing data to ensure pristine state with new departments
    try:
        db.execute_db("DELETE FROM feedback")
        db.execute_db("DELETE FROM users")
        # Reset AUTO_INCREMENT
        db.execute_db("ALTER TABLE users AUTO_INCREMENT = 1")
        db.execute_db("ALTER TABLE feedback AUTO_INCREMENT = 1")
        print("[DB] Cleared old records successfully.")
    except Exception as e:
        print(f"[DB Warning during clear] {e}")

    # 1. Seed Super Admin
    admin_hash = generate_password_hash(ADMIN_USER["password"])
    admin_id = db.execute_db(
        "INSERT INTO users (name, email, password_hash, role, department, status) VALUES (%s, %s, %s, %s, %s, 'Active')",
        (ADMIN_USER["name"], ADMIN_USER["email"], admin_hash, ADMIN_USER["role"], ADMIN_USER["department"])
    )
    print(f"Created Super Admin: {ADMIN_USER['name']} ({ADMIN_USER['email']}) [ID: {admin_id}]")

    # 2. Seed Faculty / Department Admins (one for each of the 8 departments)
    faculty_id_map = {}
    for f in FACULTY_USERS:
        f_hash = generate_password_hash(f["password"])
        fid = db.execute_db(
            "INSERT INTO users (name, email, password_hash, role, department, status) VALUES (%s, %s, %s, %s, %s, 'Active')",
            (f["name"], f["email"], f_hash, f["role"], f["department"])
        )
        faculty_id_map[f["email"]] = fid
        print(f"Created Faculty Dept Admin: {f['name']} ({f['email']}) -> Dept: {f['department']} [ID: {fid}]")

    # 3. Seed Students
    student_id_map = {}
    for s in STUDENTS:
        s_hash = generate_password_hash(s["password"])
        sid = db.execute_db(
            "INSERT INTO users (name, email, password_hash, role, department, status) VALUES (%s, %s, %s, %s, %s, %s)",
            (s["name"], s["email"], s_hash, s["role"], s["department"], s["status"])
        )
        student_id_map[s["email"]] = sid
        print(f"Created Student: {s['name']} ({s['email']}) -> Dept: {s['department']} [ID: {sid}]")

    # 4. Seed Feedback items with AI sentiment analysis
    print("\nAnalyzing and seeding realistic feedback records...")
    now = datetime.datetime.now()

    for idx, item in enumerate(FEEDBACK_ITEMS):
        user_email = item.get("student_email")
        user_id = student_id_map.get(user_email)
        stu_match = next((s for s in STUDENTS if s["email"] == user_email), None)
        user_name = stu_match["name"] if stu_match else "Anonymous Student"

        # AI NLP Analysis
        ai_res = analyze_feedback(item["text"])
        sentiment = ai_res.get("sentiment", "Neutral")
        sentiment_score = float(ai_res.get("sentiment_score", 0.0))

        # Align sentiment with rating
        rating = item["rating"]
        if rating >= 4 and sentiment == "Negative":
            sentiment = "Positive"
            sentiment_score = 0.82
        elif rating <= 2 and sentiment == "Positive":
            sentiment = "Negative"
            sentiment_score = -0.75
        elif rating == 3:
            sentiment = "Neutral"
            sentiment_score = 0.05

        category = item["category"]
        days_ago = (idx * 28) // len(FEEDBACK_ITEMS)
        hours_ago = random.randint(1, 18)
        created_time = now - datetime.timedelta(days=days_ago, hours=hours_ago)

        feedback_id = db.execute_db(
            """INSERT INTO feedback (user_id, name, department, feedback_text, rating, sentiment, sentiment_score, category, created_at)
               VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)""",
            (user_id, user_name, item["department"], item["text"], rating, sentiment, sentiment_score, category, created_time)
        )
        print(f"Feedback #{feedback_id}: [{sentiment}] ({rating} stars) {category} | {item['department']} - By: {user_name}")

    total_users = db.query_db("SELECT COUNT(*) as c FROM users", one=True)["c"]
    total_feedbacks = db.query_db("SELECT COUNT(*) as c FROM feedback", one=True)["c"]
    print("\n" + "=" * 60)
    print(f"Database successfully seeded!")
    print(f"Total Users: {total_users} (1 Super Admin + 8 Faculty Admins + {len(STUDENTS)} Students)")
    print(f"Total Feedback: {total_feedbacks}")
    print("=" * 60)

if __name__ == "__main__":
    seed_database()
