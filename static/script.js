// script.js

const socket = io();

if (window.location.pathname === '/') {
    // Index page
    const createRoomBtn = document.getElementById('create-room');
    const joinBtn = document.getElementById('join-btn');
    const roomIdInput = document.getElementById('room-id');
    const roomCreatedDiv = document.getElementById('room-created');
    const createdRoomIdSpan = document.getElementById('created-room-id');
    const enterRoomBtn = document.getElementById('enter-room');

    createRoomBtn.addEventListener('click', () => {
        socket.emit('create_room');
    });

    joinBtn.addEventListener('click', () => {
        const roomId = roomIdInput.value.trim();
        if (roomId) {
            window.location.href = `/room/${roomId}`;
        }
    });

    socket.on('room_created', (data) => {
        createdRoomIdSpan.textContent = data.room_id;
        roomCreatedDiv.style.display = 'block';
    });

    enterRoomBtn.addEventListener('click', () => {
        const roomId = createdRoomIdSpan.textContent;
        window.location.href = `/room/${roomId}`;
    });
} else if (window.location.pathname.startsWith('/room/')) {
    // Room page
    const roomId = window.roomId;
    const shareScreenBtn = document.getElementById('share-screen');
    const stopShareBtn = document.getElementById('stop-share');
    const localVideo = document.getElementById('local-video');
    const remoteVideosDiv = document.getElementById('remote-videos');

    let localStream;
    let peerConnections = {};
    let remoteStreams = {};

    socket.emit('join_room', { room_id: roomId });

    socket.on('user_joined', (data) => {
        const userId = data.user_id;
        createPeerConnection(userId);
    });

    socket.on('user_left', (data) => {
        const userId = data.user_id;
        if (peerConnections[userId]) {
            peerConnections[userId].close();
            delete peerConnections[userId];
        }
        if (remoteStreams[userId]) {
            remoteStreams[userId].getTracks().forEach(track => track.stop());
            delete remoteStreams[userId];
            const video = document.getElementById(`remote-video-${userId}`);
            if (video) video.remove();
        }
    });

    socket.on('new_user', (data) => {
        const userId = data.user_id;
        createPeerConnection(userId);
        // Send offer to new user
        if (localStream) {
            peerConnections[userId].addStream(localStream);
            peerConnections[userId].createOffer().then(offer => {
                return peerConnections[userId].setLocalDescription(offer);
            }).then(() => {
                socket.emit('offer', {
                    room_id: roomId,
                    offer: peerConnections[userId].localDescription,
                    from: socket.id,
                    to: userId
                });
            });
        }
    });

    socket.on('offer', (data) => {
        const from = data.from;
        if (!peerConnections[from]) {
            createPeerConnection(from);
        }
        peerConnections[from].setRemoteDescription(new RTCSessionDescription(data.offer)).then(() => {
            if (localStream) {
                peerConnections[from].addStream(localStream);
            }
            return peerConnections[from].createAnswer();
        }).then(answer => {
            return peerConnections[from].setLocalDescription(answer);
        }).then(() => {
            socket.emit('answer', {
                room_id: roomId,
                answer: peerConnections[from].localDescription,
                from: socket.id,
                to: from
            });
        });
    });

    socket.on('answer', (data) => {
        const from = data.from;
        peerConnections[from].setRemoteDescription(new RTCSessionDescription(data.answer));
    });

    socket.on('ice_candidate', (data) => {
        const from = data.from;
        peerConnections[from].addIceCandidate(new RTCIceCandidate(data.candidate));
    });

    function createPeerConnection(userId) {
        const pc = new RTCPeerConnection();
        peerConnections[userId] = pc;

        pc.onicecandidate = (event) => {
            if (event.candidate) {
                socket.emit('ice_candidate', {
                    room_id: roomId,
                    candidate: event.candidate,
                    from: socket.id,
                    to: userId
                });
            }
        };

        pc.onaddstream = (event) => {
            remoteStreams[userId] = event.stream;
            const video = document.createElement('video');
            video.id = `remote-video-${userId}`;
            video.srcObject = event.stream;
            video.autoplay = true;
            remoteVideosDiv.appendChild(video);
        };

        pc.onremovestream = (event) => {
            const video = document.getElementById(`remote-video-${userId}`);
            if (video) video.remove();
            delete remoteStreams[userId];
        };
    }

    shareScreenBtn.addEventListener('click', () => {
        navigator.mediaDevices.getDisplayMedia({ video: true }).then(stream => {
            localStream = stream;
            localVideo.srcObject = stream;
            // Add to existing connections
            Object.keys(peerConnections).forEach(userId => {
                peerConnections[userId].addStream(stream);
                peerConnections[userId].createOffer().then(offer => {
                    return peerConnections[userId].setLocalDescription(offer);
                }).then(() => {
                    socket.emit('offer', {
                        room_id: roomId,
                        offer: peerConnections[userId].localDescription,
                        from: socket.id,
                        to: userId
                    });
                });
            });
        });
    });

    stopShareBtn.addEventListener('click', () => {
        if (localStream) {
            localStream.getTracks().forEach(track => track.stop());
            localVideo.srcObject = null;
            localStream = null;
            // Remove from connections
            Object.keys(peerConnections).forEach(userId => {
                peerConnections[userId].getSenders().forEach(sender => {
                    if (sender.track && sender.track.kind === 'video') {
                        peerConnections[userId].removeTrack(sender);
                    }
                });
                peerConnections[userId].createOffer().then(offer => {
                    return peerConnections[userId].setLocalDescription(offer);
                }).then(() => {
                    socket.emit('offer', {
                        room_id: roomId,
                        offer: peerConnections[userId].localDescription,
                        from: socket.id,
                        to: userId
                    });
                });
            });
        }
    });

    window.addEventListener('beforeunload', () => {
        socket.emit('leave_room', { room_id: roomId });
    });
}