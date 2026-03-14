from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

class Contact(db.Model):

    id = db.Column(db.Integer, primary_key=True)

    name = db.Column(db.String)

    email = db.Column(db.String)

    message = db.Column(db.String)