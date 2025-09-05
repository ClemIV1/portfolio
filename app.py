from flask import Flask, render_template, request, redirect, url_for, session, flash
from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash, check_password_hash
import random
import string
import os

app = Flask(__name__)
app.secret_key = 'supersecretkey'
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///mailbox.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)

# Models
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(128), nullable=False)

    def set_password(self, password):
        self.password_hash = generate_password_hash(password)

    def check_password(self, password):
        return check_password_hash(self.password_hash, password)

class Email(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    sender = db.Column(db.String(120), nullable=False)
    recipient = db.Column(db.String(120), nullable=False)
    subject = db.Column(db.String(255))
    body = db.Column(db.Text)
    read = db.Column(db.Boolean, default=False)

# Utility functions
def generate_email_address():
    username = ''.join(random.choices(string.ascii_lowercase + string.digits, k=8))
    domain = "fakemail.local"
    return f"{username}@{domain}"

def generate_password(length=10):
    chars = string.ascii_letters + string.digits
    return ''.join(random.choices(chars, k=length))

# Routes
@app.route('/')
def index():
    if 'user_email' in session:
        return redirect(url_for('inbox'))
    return render_template('index.html')

@app.route('/register')
def register():
    # Auto-generate email and password
    email = generate_email_address()
    password = generate_password()
    if User.query.filter_by(email=email).first():
        flash("Email collision, please try again.")
        return redirect(url_for('index'))
    user = User(email=email)
    user.set_password(password)
    db.session.add(user)
    db.session.commit()
    flash(f"Account created! Email: {email} Password: {password}")
    return redirect(url_for('login'))

@app.route('/login', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        email = request.form['email']
        password = request.form['password']
        user = User.query.filter_by(email=email).first()
        if user and user.check_password(password):
            session['user_email'] = user.email
            return redirect(url_for('inbox'))
        else:
            flash('Invalid email or password')
    return render_template('login.html')

@app.route('/logout')
def logout():
    session.pop('user_email', None)
    return redirect(url_for('index'))

@app.route('/inbox')
def inbox():
    if 'user_email' not in session:
        return redirect(url_for('login'))
    emails = Email.query.filter_by(recipient=session['user_email']).order_by(Email.id.desc()).all()
    return render_template('inbox.html', emails=emails)

@app.route('/email/<int:email_id>')
def read_email(email_id):
    if 'user_email' not in session:
        return redirect(url_for('login'))
    email = Email.query.get_or_404(email_id)
    if email.recipient != session['user_email']:
        flash("You don't have permission to view this email.")
        return redirect(url_for('inbox'))
    if not email.read:
        email.read = True
        db.session.commit()
    return render_template('email.html', email=email)

@app.route('/compose', methods=['GET', 'POST'])
def compose():
    if 'user_email' not in session:
        return redirect(url_for('login'))
    if request.method == 'POST':
        recipient = request.form['recipient']
        subject = request.form['subject']
        body = request.form['body']
        sender = session['user_email']
        # Check recipient exists
        if not User.query.filter_by(email=recipient).first():
            flash("Recipient email does not exist in the system.")
            return redirect(url_for('compose'))
        email = Email(sender=sender, recipient=recipient, subject=subject, body=body)
        db.session.add(email)
        db.session.commit()
        flash("Email sent!")
        return redirect(url_for('inbox'))
    return render_template('compose.html')

if __name__ == '__main__':
    if not os.path.exists('mailbox.db'):
        db.create_all()
    app.run(debug=True)
