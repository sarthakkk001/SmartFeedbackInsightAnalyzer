import os
import random
import datetime
from werkzeug.security import generate_password_hash
import db
from model import analyze_feedback

# List of realistic students to add across various departments
STUDENTS = [
    {"name": "Ananya Sharma", "email": "ananya.sharma@college.edu", "department": "Computer Science", "status": "Active"},
    {"name": "Priya Patel", "email": "priya.patel@college.edu", "department": "IT", "status": "Active"},
    {"name": "Rahul Verma", "email": "rahul.verma@college.edu", "department": "Mechanical", "status": "Active"},
    {"name": "Devansh Gupta", "email": "devansh.gupta@college.edu", "department": "Computer Science", "status": "Active"},
    {"name": "Tanvi Deshmukh", "email": "tanvi.deshmukh@college.edu", "department": "Civil", "status": "Active"},
    {"name": "Arjun Singhania", "email": "arjun.singhania@college.edu", "department": "Electrical", "status": "Active"},
    {"name": "Ishita Joshi", "email": "ishita.joshi@college.edu", "department": "Business", "status": "Active"},
    {"name": "Sameer Khan", "email": "sameer.khan@college.edu", "department": "IT", "status": "Active"},
    {"name": "Rohan Kulkarni", "email": "rohan.kulkarni@college.edu", "department": "Computer Science", "status": "Active"},
    {"name": "Karthik Menon", "email": "karthik.menon@college.edu", "department": "Mechanical", "status": "Active"},
    {"name": "Swati Nair", "email": "swati.nair@college.edu", "department": "Civil", "status": "Active"},
    {"name": "Vikramaditya Rao", "email": "vikramaditya.rao@college.edu", "department": "Electrical", "status": "Active"},
    {"name": "Riya Sen", "email": "riya.sen@college.edu", "department": "Business", "status": "Active"},
    {"name": "Siddharth Malhotra", "email": "siddharth.m@college.edu", "department": "Computer Science", "status": "Inactive"},
    {"name": "Neha Reddy", "email": "neha.reddy@college.edu", "department": "IT", "status": "Active"},
    {"name": "Aditi Roy", "email": "aditi.roy@college.edu", "department": "Business", "status": "Active"},
    {"name": "Manish Pandey", "email": "manish.pandey@college.edu", "department": "Mechanical", "status": "Active"},
    {"name": "Kavya Iyer", "email": "kavya.iyer@college.edu", "department": "Electrical", "status": "Active"}
]

# Rich set of authentic feedback texts covering various situations, ratings, categories, and sentiments
FEEDBACK_ITEMS = [
    # Positive - Faculty & Academics
    {
        "student_idx": 0,
        "department": "Computer Science",
        "category": "Faculty",
        "rating": 5,
        "text": "The professors in the Computer Science department are exceptionally knowledgeable and patient. They provide clear explanations and practical coding exercises during lab hours."
    },
    {
        "student_idx": 1,
        "department": "IT",
        "category": "Academics",
        "rating": 5,
        "text": "The cloud computing and cybersecurity syllabus is very up-to-date with modern industry standards. The real-world capstone projects have prepared us well for tech placements."
    },
    {
        "student_idx": 2,
        "department": "Mechanical",
        "category": "Faculty",
        "rating": 4,
        "text": "Dr. Kulkarni makes thermodynamics fascinating and practical. He always takes extra tutorial sessions before mid-term exams to clear every doubt."
    },
    {
        "student_idx": 3,
        "department": "Computer Science",
        "category": "Academics",
        "rating": 5,
        "text": "The Artificial Intelligence and Deep Learning elective offered outstanding practical assignments. We built real computer vision models from scratch."
    },
    {
        "student_idx": 6,
        "department": "Business",
        "category": "Faculty",
        "rating": 5,
        "text": "Professors in the business school invite guest speakers from top corporations each week. The case study discussions are lively and insightful."
    },
    {
        "student_idx": 8,
        "department": "Computer Science",
        "category": "Campus Services",
        "rating": 4,
        "text": "The career center provided excellent guidance for resume preparation and mock coding interviews. Highly satisfied with placement support."
    },
    {
        "student_idx": 11,
        "department": "Electrical",
        "category": "Faculty",
        "rating": 5,
        "text": "Faculty guidance on our renewable energy micro-grid project was phenomenal. We won second prize in the national engineering hackathon!"
    },
    {
        "student_idx": 12,
        "department": "Business",
        "category": "Academics",
        "rating": 4,
        "text": "The financial analytics coursework gave us great hands-on experience with Excel modeling and Tableau dashboards."
    },

    # Negative - Infrastructure, Facilities & Campus Services
    {
        "student_idx": 4,
        "department": "Civil",
        "category": "Facilities",
        "rating": 2,
        "text": "The central library does not have sufficient latest editions of structural design textbooks. Please procure more physical copies and grant IEEE digital access."
    },
    {
        "student_idx": 5,
        "department": "Electrical",
        "category": "Infrastructure",
        "rating": 1,
        "text": "Several oscilloscopes and DC power supply units in the circuits laboratory are malfunctioning. Practical exams get delayed due to equipment shortages."
    },
    {
        "student_idx": 7,
        "department": "IT",
        "category": "Infrastructure",
        "rating": 2,
        "text": "Campus Wi-Fi connectivity in Block B is very slow and disconnects frequently during online lab submissions. Network coverage needs immediate upgrade."
    },
    {
        "student_idx": 9,
        "department": "Mechanical",
        "category": "Facilities",
        "rating": 2,
        "text": "The workshop CNC machine has been out of order for over three weeks. We are unable to complete our mechanical fabrication practicals on time."
    },
    {
        "student_idx": 10,
        "department": "Civil",
        "category": "Infrastructure",
        "rating": 1,
        "text": "Classroom air conditioning and projectors in the south wing often stop working during afternoon lectures. The rooms become very hot and stuffy."
    },
    {
        "student_idx": 13,
        "department": "Computer Science",
        "category": "Campus Services",
        "rating": 2,
        "text": "Cafeteria food prices have increased significantly, but food quality and hygiene have noticeably deteriorated. Several tables are left uncleaned during lunch."
    },
    {
        "student_idx": 14,
        "department": "IT",
        "category": "Facilities",
        "rating": 2,
        "text": "Drinking water filters on the 3rd floor are often out of service or leaking water. Maintenance requests take days to resolve."
    },
    {
        "student_idx": 16,
        "department": "Mechanical",
        "category": "Campus Services",
        "rating": 1,
        "text": "The campus shuttle bus service is always overcrowded and rarely runs on schedule during morning rush hours, causing students to be late for 9 AM lectures."
    },

    # Neutral / Balanced - Suggestions and Mixed Feedback
    {
        "student_idx": 0,
        "department": "Computer Science",
        "category": "Academics",
        "rating": 3,
        "text": "The theoretical lectures on Database Systems are good, but we need more hands-on query optimization and NoSQL assignments in the weekly lab syllabus."
    },
    {
        "student_idx": 1,
        "department": "IT",
        "category": "Campus Services",
        "rating": 3,
        "text": "The sports complex facilities are decent, though gym equipment maintenance could be better. Basketball court floodlights need bulb replacements."
    },
    {
        "student_idx": 2,
        "department": "Mechanical",
        "category": "Academics",
        "rating": 3,
        "text": "The CAD modeling curriculum is satisfactory. However, introducing modern 3D printing and Additive Manufacturing modules would add great value."
    },
    {
        "student_idx": 6,
        "department": "Business",
        "category": "Infrastructure",
        "rating": 3,
        "text": "Seminar halls have good sound systems, but high-speed charging sockets are limited for students taking digital notes on laptops during long conferences."
    },
    {
        "student_idx": 7,
        "department": "IT",
        "category": "Faculty",
        "rating": 3,
        "text": "Teaching assistants are helpful, but grading rubrics for midterm assignments should be published earlier so students know where they lost marks."
    },
    {
        "student_idx": 15,
        "department": "Business",
        "category": "Campus Services",
        "rating": 3,
        "text": "The hostel accommodation is average. Laundry facilities are functional, but Wi-Fi router speed in the dorm corridors fluctuates during peak evening hours."
    },
    {
        "student_idx": 17,
        "department": "Electrical",
        "category": "Academics",
        "rating": 3,
        "text": "Power systems lab experiments are standard. It would be helpful if the department organized more industrial site visits to electrical substations."
    },

    # Additional Anonymous & Student entries for rich volume
    {
        "student_idx": None, # Anonymous
        "name": "Anonymous Student",
        "department": "Computer Science",
        "category": "Faculty",
        "rating": 5,
        "text": "Heartfelt thanks to the data science professors who stayed after hours to guide student research papers submitted to IEEE conferences!"
    },
    {
        "student_idx": None, # Anonymous
        "name": "Anonymous Student",
        "department": "Civil",
        "category": "Facilities",
        "rating": 2,
        "text": "Surveying equipment in the civil yard needs recalibration. Total Station instruments often show battery warnings within 20 minutes of field work."
    },
    {
        "student_idx": None, # Anonymous
        "name": "Anonymous Student",
        "department": "Mechanical",
        "category": "Infrastructure",
        "rating": 4,
        "text": "The new robotics lab setup with robotic arms and PLC controllers is impressive and has significantly improved our practical learning experience."
    },
    {
        "student_idx": 3,
        "department": "Computer Science",
        "category": "Campus Services",
        "rating": 5,
        "text": "The annual college tech fest and hackathon was exceptionally well organized this year with great industry mentors and smooth logistics."
    },
    {
        "student_idx": 8,
        "department": "Computer Science",
        "category": "Facilities",
        "rating": 1,
        "text": "Air conditioning in computer lab 2 has been non-functional during afternoon coding exams, making the room uncomfortably hot and noisy."
    },
    {
        "student_idx": 11,
        "department": "Electrical",
        "category": "Others",
        "rating": 4,
        "text": "Campus security and visitor gate pass management is very professional and prompt. The environment feels safe and organized."
    },
    {
        "student_idx": 14,
        "department": "IT",
        "category": "Academics",
        "rating": 4,
        "text": "The introduction of DevOps and Docker containerization workshops was timely and immensely helpful for upcoming software engineering roles."
    },
    {
        "student_idx": 15,
        "department": "Business",
        "category": "Others",
        "rating": 3,
        "text": "Extracurricular club funding process should be simplified. Student clubs face delays in securing approvals for inter-college cultural events."
    }
]

def seed_database():
    print("Connecting to database and seeding student users...")
    db.initialize_database()

    default_password_hash = generate_password_hash("student123")
    user_id_map = {}

    for stu in STUDENTS:
        # Check if user already exists
        existing = db.query_db("SELECT id FROM users WHERE email = %s", (stu['email'],), one=True)
        if existing:
            user_id_map[stu['email']] = existing['id']
            print(f"User '{stu['name']}' already exists (ID: {existing['id']})")
        else:
            uid = db.execute_db(
                """INSERT INTO users (name, email, password_hash, role, department, status)
                   VALUES (%s, %s, %s, %s, %s, %s)""",
                (stu['name'], stu['email'], default_password_hash, 'Student', stu['department'], stu['status'])
            )
            user_id_map[stu['email']] = uid
            print(f"Created student user: {stu['name']} ({stu['email']}) -> ID: {uid}")

    print("\nSeeding feedback records with AI analysis...")
    now = datetime.datetime.now()

    for idx, item in enumerate(FEEDBACK_ITEMS):
        # Determine user details
        user_id = None
        user_name = item.get("name")
        if item.get("student_idx") is not None:
            stu_info = STUDENTS[item["student_idx"]]
            user_id = user_id_map.get(stu_info["email"])
            user_name = stu_info["name"]
        elif not user_name:
            user_name = "Anonymous Student"

        # Run AI model analysis on feedback text
        ai_res = analyze_feedback(item["text"])
        
        # Determine sentiment score and sentiment label
        sentiment = ai_res.get("sentiment", "Neutral")
        sentiment_score = float(ai_res.get("sentiment_score", 0.0))
        
        # Ensure sentiment aligns with rating if needed
        rating = item["rating"]
        if rating >= 4 and sentiment == 'Negative':
            sentiment = 'Positive'
            sentiment_score = 0.75
        elif rating <= 2 and sentiment == 'Positive':
            sentiment = 'Negative'
            sentiment_score = -0.70
        elif rating == 3:
            sentiment = 'Neutral'
            sentiment_score = 0.05
            
        category = item.get("category") or str(ai_res.get("category", "Others"))
        
        # Spread timestamps over the last 28 days for smooth charts
        days_ago = (idx * 28) // len(FEEDBACK_ITEMS)
        hours_ago = random.randint(1, 18)
        created_time = now - datetime.timedelta(days=days_ago, hours=hours_ago)

        fid = db.execute_db(
            """INSERT INTO feedback (user_id, name, department, feedback_text, rating, sentiment, sentiment_score, category, created_at)
               VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)""",
            (user_id, user_name, item["department"], item["text"], rating, sentiment, sentiment_score, category, created_time)
        )
        print(f"Added Feedback #{fid}: [{sentiment}] ({rating} stars) - {category} | {item['department']} - By: {user_name}")

    total_users = db.query_db("SELECT COUNT(*) as count FROM users", one=True)['count']
    total_feedbacks = db.query_db("SELECT COUNT(*) as count FROM feedback", one=True)['count']
    print(f"\nSeeding complete!")
    print(f"Total Users in DB: {total_users}")
    print(f"Total Feedbacks in DB: {total_feedbacks}")

if __name__ == "__main__":
    seed_database()
