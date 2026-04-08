from flask import Flask, render_template, request
from flask_socketio import SocketIO, join_room, leave_room, emit
import random
import string

app = Flask(__name__)
app.config['SECRET_KEY'] = 'secret!'
socketio = SocketIO(app, cors_allowed_origins="*")

# Store rooms and users
rooms = {}

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/about')
def about():
    return render_template('about.html')

@app.route('/features')
def features():
    return render_template('features.html')

@app.route('/contact')
def contact():
    return render_template('contact.html')

@app.route('/navbar-demo')
def navbar_demo():
    return render_template('navbar_demo.html')

@app.route('/signin')
def signin():
    return render_template('signin.html')

@app.route('/login')
def login():
    return render_template('login.html')

@app.route('/room/<room_id>')
def room(room_id):
    return render_template('room.html', room_id=room_id)

@socketio.on('create_room')
def create_room():
    room_id = ''.join(random.choices(string.ascii_uppercase + string.digits, k=6))
    rooms[room_id] = []
    emit('room_created', {'room_id': room_id})

@socketio.on('join_room')
def on_join(data):
    room_id = data['room_id']
    if room_id not in rooms:
        emit('error', {'message': 'Room does not exist'})
        return
    join_room(room_id)
    rooms[room_id].append(request.sid)
    emit('user_joined', {'user_id': request.sid}, room=room_id, skip_sid=request.sid)
    # Notify existing users to connect to new user
    for user in rooms[room_id]:
        if user != request.sid:
            emit('new_user', {'user_id': request.sid}, room=user)

@socketio.on('leave_room')
def on_leave(data):
    room_id = data['room_id']
    if room_id in rooms and request.sid in rooms[room_id]:
        rooms[room_id].remove(request.sid)
        leave_room(room_id)
        emit('user_left', {'user_id': request.sid}, room=room_id)

@socketio.on('offer')
def on_offer(data):
    emit('offer', data, room=data['room_id'], skip_sid=request.sid)

@socketio.on('answer')
def on_answer(data):
    emit('answer', data, room=data['room_id'], skip_sid=request.sid)

@socketio.on('ice_candidate')
def on_ice_candidate(data):
    emit('ice_candidate', data, room=data['room_id'], skip_sid=request.sid)

if __name__ == '__main__':
    socketio.run(app, debug=True)