# Screen Sharing App

This is a Flask-based screen sharing demo app using Flask-SocketIO for real-time room and signaling support.

## Requirements

- Python 3.11 or later
- The packages listed in `requirements.txt`

## Install dependencies

1. Open a terminal in the project folder.
2. Create and activate a virtual environment (recommended):

```powershell
python -m venv venv
venv\Scripts\Activate.ps1
```

3. Install required packages:

```powershell
pip install -r requirements.txt
```

## Run the app

1. In the same terminal, start the Flask app:

```powershell
python app.py
```

2. After the server starts, open this URL in Google Chrome:

```text
http://127.0.0.1:5000/
```

## How to test with two tabs

Because the app is not publicly hosted, use two Chrome tabs on the same computer to simulate teacher and student sessions.

1. Open the first Chrome tab and use the teacher identity to create a room.
2. Copy the generated room ID.
3. Open the second Chrome tab and use the student identity to join the room by entering the same room ID.
4. Both tabs should now display the room output and show that the connection is active.

## Why use two tabs

- The app is currently local/private, so separate phones or public access are not available.
- Using two tabs in Chrome allows you to see both sides of the room connection at once.
- This is the best way to verify teacher and student behavior locally.

## Notes

- If you want to test in two separate browser windows instead of tabs, that will also work.
- The app uses WebSocket signaling, so keep the terminal running while testing.
- There is no screenshot included because the app is not publicly available yet.

## Files of interest

- `app.py` - main Flask application and Socket.IO event handlers
- `requirements.txt` - Python package dependencies
- `templates/room.html` - room UI page

## Additional instruction

If you want to add more notes or conversations to this README later, simply edit this file and include the step-by-step process in English.
