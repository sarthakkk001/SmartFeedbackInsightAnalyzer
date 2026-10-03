import os
import pymysql
import pymysql.cursors
from dotenv import load_dotenv

# Load environment variables
load_dotenv(os.path.join(os.path.dirname(__file__), '.env'))

DB_HOST = os.getenv('DB_HOST', '127.0.0.1')
DB_PORT = int(os.getenv('DB_PORT', 3306))
DB_USER = os.getenv('DB_USER', 'root')
DB_PASSWORD = os.getenv('DB_PASSWORD', 'root')
DB_NAME = os.getenv('DB_NAME', 'SmartFeedbackDB')


def get_connection():
    """Establish and return a PyMySQL connection with DictCursor."""
    return pymysql.connect(
        host=DB_HOST,
        port=DB_PORT,
        user=DB_USER,
        password=DB_PASSWORD,
        database=DB_NAME,
        cursorclass=pymysql.cursors.DictCursor,
        autocommit=True,
        charset='utf8mb4'
    )


def initialize_database():
    """Ensure database and required tables exist on application startup."""
    try:
        # First connect without database selected to create it if not present
        server_conn = pymysql.connect(
            host=DB_HOST,
            port=DB_PORT,
            user=DB_USER,
            password=DB_PASSWORD,
            autocommit=True,
            charset='utf8mb4'
        )
        with server_conn.cursor() as cursor:
            cursor.execute(f"CREATE DATABASE IF NOT EXISTS `{DB_NAME}` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;")
        server_conn.close()

        # Now connect to database and run schema.sql if tables are absent
        conn = get_connection()
        with conn.cursor() as cursor:
            cursor.execute("SHOW TABLES LIKE 'feedback';")
            table_exists = cursor.fetchone()

            if not table_exists:
                schema_path = os.path.join(os.path.dirname(__file__), 'data', 'schema.sql')
                if os.path.exists(schema_path):
                    with open(schema_path, 'r', encoding='utf-8') as f:
                        sql_commands = f.read().split(';')
                        for cmd in sql_commands:
                            cmd = cmd.strip()
                            if cmd:
                                try:
                                    cursor.execute(cmd)
                                except Exception as cmd_err:
                                    print(f"[DB Init Warning] {cmd_err}")
                    print(f"[DB] Initialized database '{DB_NAME}' with schema.sql successfully.")
        conn.close()
        return True
    except Exception as e:
        print(f"[DB Init Error] Failed to initialize MySQL database '{DB_NAME}': {e}")
        return False


def query_db(query, args=(), one=False):
    """Execute a SELECT query and return results as dictionary/list of dicts."""
    conn = get_connection()
    try:
        with conn.cursor() as cursor:
            cursor.execute(query, args)
            rv = cursor.fetchall()
            return (rv[0] if rv else None) if one else rv
    finally:
        conn.close()


def execute_db(query, args=()):
    """Execute INSERT, UPDATE, or DELETE query and return lastrowid."""
    conn = get_connection()
    try:
        with conn.cursor() as cursor:
            cursor.execute(query, args)
            return cursor.lastrowid
    finally:
        conn.close()
