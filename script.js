// NUST Campus Navigation - Single page client-side implementation

const campusGraph = {
    'Main Gate': {
        'Administration Block': 150,
        'Library': 180,
        'Parking Area': 100
    },
    'Administration Block': {
        'Main Gate': 150,
        'Library': 120,
        'Lecture Theatre 1': 80,
        'Student Centre': 200
    },
    'Library': {
        'Main Gate': 180,
        'Administration Block': 120,
        'Lecture Theatre 1': 90,
        'Lecture Theatre 2': 110,
        'Science Faculty': 160
    },
    'Lecture Theatre 1': {
        'Administration Block': 80,
        'Library': 90,
        'Lecture Theatre 2': 70,
        'Engineering Faculty': 130
    },
    'Lecture Theatre 2': {
        'Library': 110,
        'Lecture Theatre 1': 70,
        'Lecture Theatre 3': 60,
        'Commerce Faculty': 140
    },
    'Lecture Theatre 3': {
        'Lecture Theatre 2': 60,
        'Commerce Faculty': 100,
        'Student Centre': 180
    },
    'Engineering Faculty': {
        'Lecture Theatre 1': 130,
        'Science Faculty': 90,
        'Hostels': 250
    },
    'Science Faculty': {
        'Library': 160,
        'Engineering Faculty': 90,
        'Medical Centre': 120
    },
    'Commerce Faculty': {
        'Lecture Theatre 2': 140,
        'Lecture Theatre 3': 100,
        'Cafeteria': 80,
        'Sports Complex': 200
    },
    'Student Centre': {
        'Administration Block': 200,
        'Lecture Theatre 3': 180,
        'Cafeteria': 60,
        'Sports Complex': 150
    },
    'Sports Complex': {
        'Commerce Faculty': 200,
        'Student Centre': 150,
        'Hostels': 180
    },
    'Hostels': {
        'Engineering Faculty': 250,
        'Sports Complex': 180,
        'Medical Centre': 100
    },
    'Medical Centre': {
        'Science Faculty': 120,
        'Hostels': 100,
        'Cafeteria': 90
    },
    'Cafeteria': {
        'Commerce Faculty': 80,
        'Student Centre': 60,
        'Medical Centre': 90,
        'Parking Area': 120
    },
    'Parking Area': {
        'Main Gate': 100,
        'Cafeteria': 120
    }
};

const directions = {
    'Main Gate': {
        'Administration Block': "From the Main Gate, walk straight ahead towards the administration building. The Administration Block will be on your right after about 150 meters.",
        'Library': "From the Main Gate, walk straight ahead and turn left at the first junction. The Library is about 180 meters ahead.",
        'Parking Area': "From the Main Gate, walk to your left along the perimeter road. The Parking Area is about 100 meters ahead."
    },
    'Administration Block': {
        'Main Gate': "From the Administration Block, walk back towards the entrance. The Main Gate is about 150 meters behind you.",
        'Library': "From the Administration Block, walk to your right and continue straight. The Library is about 120 meters ahead.",
        'Lecture Theatre 1': "From the Administration Block, walk to your left towards the academic buildings. Lecture Theatre 1 is about 80 meters ahead.",
        'Student Centre': "From the Administration Block, walk past the Library and continue straight. The Student Centre is about 200 meters ahead."
    },
    'Library': {
        'Main Gate': "From the Library, walk back towards the entrance and turn right. The Main Gate is about 180 meters behind you.",
        'Administration Block': "From the Library, walk to your left towards the administration area. The Administration Block is about 120 meters ahead.",
        'Lecture Theatre 1': "From the Library, walk to your right. Lecture Theatre 1 is about 90 meters ahead.",
        'Lecture Theatre 2': "From the Library, continue straight ahead. Lecture Theatre 2 is about 110 meters ahead.",
        'Science Faculty': "From the Library, walk to your right and continue past Lecture Theatre 1. The Science Faculty is about 160 meters ahead."
    },
    'Lecture Theatre 1': {
        'Administration Block': "From Lecture Theatre 1, walk back towards the administration area. The Administration Block is about 80 meters behind you.",
        'Library': "From Lecture Theatre 1, walk to your left. The Library is about 90 meters ahead.",
        'Lecture Theatre 2': "From Lecture Theatre 1, continue straight ahead. Lecture Theatre 2 is about 70 meters ahead.",
        'Engineering Faculty': "From Lecture Theatre 1, walk to your right towards the engineering buildings. The Engineering Faculty is about 130 meters ahead."
    },
    'Lecture Theatre 2': {
        'Library': "From Lecture Theatre 2, walk back towards the library area. The Library is about 110 meters behind you.",
        'Lecture Theatre 1': "From Lecture Theatre 2, walk to your left. Lecture Theatre 1 is about 70 meters ahead.",
        'Lecture Theatre 3': "From Lecture Theatre 2, continue straight ahead. Lecture Theatre 3 is about 60 meters ahead.",
        'Commerce Faculty': "From Lecture Theatre 2, walk to your right. The Commerce Faculty is about 140 meters ahead."
    },
    'Lecture Theatre 3': {
        'Lecture Theatre 2': "From Lecture Theatre 3, walk back. Lecture Theatre 2 is about 60 meters behind you.",
        'Commerce Faculty': "From Lecture Theatre 3, walk to your right. The Commerce Faculty is about 100 meters ahead.",
        'Student Centre': "From Lecture Theatre 3, continue straight ahead. The Student Centre is about 180 meters ahead."
    },
    'Engineering Faculty': {
        'Lecture Theatre 1': "From the Engineering Faculty, walk back towards the lecture theatres. Lecture Theatre 1 is about 130 meters behind you.",
        'Science Faculty': "From the Engineering Faculty, walk to your right. The Science Faculty is about 90 meters ahead.",
        'Hostels': "From the Engineering Faculty, walk straight ahead towards the residential area. The Hostels are about 250 meters ahead."
    },
    'Science Faculty': {
        'Library': "From the Science Faculty, walk back towards the library area. The Library is about 160 meters behind you.",
        'Engineering Faculty': "From the Science Faculty, walk to your left. The Engineering Faculty is about 90 meters ahead.",
        'Medical Centre': "From the Science Faculty, continue straight ahead. The Medical Centre is about 120 meters ahead."
    },
    'Commerce Faculty': {
        'Lecture Theatre 2': "From the Commerce Faculty, walk back towards the lecture theatres. Lecture Theatre 2 is about 140 meters behind you.",
        'Lecture Theatre 3': "From the Commerce Faculty, walk to your left. Lecture Theatre 3 is about 100 meters ahead.",
        'Cafeteria': "From the Commerce Faculty, walk straight ahead. The Cafeteria is about 80 meters ahead.",
        'Sports Complex': "From the Commerce Faculty, walk to your right towards the sports area. The Sports Complex is about 200 meters ahead."
    },
    'Student Centre': {
        'Administration Block': "From the Student Centre, walk back towards the administration area. The Administration Block is about 200 meters behind you.",
        'Lecture Theatre 3': "From the Student Centre, walk to your left. Lecture Theatre 3 is about 180 meters ahead.",
        'Cafeteria': "From the Student Centre, walk straight ahead. The Cafeteria is about 60 meters ahead.",
        'Sports Complex': "From the Student Centre, walk to your right. The Sports Complex is about 150 meters ahead."
    },
    'Sports Complex': {
        'Commerce Faculty': "From the Sports Complex, walk back towards the commerce area. The Commerce Faculty is about 200 meters behind you.",
        'Student Centre': "From the Sports Complex, walk to your left. The Student Centre is about 150 meters ahead.",
        'Hostels': "From the Sports Complex, continue straight ahead. The Hostels are about 180 meters ahead."
    },
    'Hostels': {
        'Engineering Faculty': "From the Hostels, walk back towards the academic area. The Engineering Faculty is about 250 meters behind you.",
        'Sports Complex': "From the Hostels, walk to your left. The Sports Complex is about 180 meters ahead.",
        'Medical Centre': "From the Hostels, walk straight ahead. The Medical Centre is about 100 meters ahead."
    },
    'Medical Centre': {
        'Science Faculty': "From the Medical Centre, walk back towards the science area. The Science Faculty is about 120 meters behind you.",
        'Hostels': "From the Medical Centre, walk to your left. The Hostels are about 100 meters ahead.",
        'Cafeteria': "From the Medical Centre, continue straight ahead. The Cafeteria is about 90 meters ahead."
    },
    'Cafeteria': {
        'Commerce Faculty': "From the Cafeteria, walk back towards the commerce area. The Commerce Faculty is about 80 meters behind you.",
        'Student Centre': "From the Cafeteria, walk to your left. The Student Centre is about 60 meters ahead.",
        'Medical Centre': "From the Cafeteria, walk to your right. The Medical Centre is about 90 meters ahead.",
        'Parking Area': "From the Cafeteria, continue straight ahead. The Parking Area is about 120 meters ahead."
    },
    'Parking Area': {
        'Main Gate': "From the Parking Area, walk towards the entrance. The Main Gate is about 100 meters ahead.",
        'Cafeteria': "From the Parking Area, walk back towards the campus. The Cafeteria is about 120 meters behind you."
    }
};

const locations = Object.keys(campusGraph);

let userName = '';
let currentLocation = '';
let destination = '';
let conversationState = 'name';

const chatMessages = document.getElementById('chat-messages');
const nameInput = document.getElementById('name-input');
const nameField = document.getElementById('name-field');
const nameSubmit = document.getElementById('name-submit');
const locationSelection = document.getElementById('location-selection');
const destinationSelection = document.getElementById('destination-selection');
const distanceOption = document.getElementById('distance-option');
const loading = document.getElementById('loading');
const directionsResult = document.getElementById('directions-result');
const continueOption = document.getElementById('continue-option');
const userNameSpan = document.getElementById('user-name');

class Dijkstra {
    constructor(graph) {
        this.graph = graph;
    }

    findShortestPath(start, end) {
        const distances = {};
        const previous = {};
        const unvisited = new Set(Object.keys(this.graph));

        for (let node of unvisited) {
            distances[node] = Infinity;
            previous[node] = null;
        }
        distances[start] = 0;

        while (unvisited.size > 0) {
            let current = null;
            let minDistance = Infinity;

            for (let node of unvisited) {
                if (distances[node] < minDistance) {
                    minDistance = distances[node];
                    current = node;
                }
            }

            if (current === null || distances[end] === Infinity) {
                break;
            }

            unvisited.delete(current);

            if (this.graph[current]) {
                for (let neighbor in this.graph[current]) {
                    if (unvisited.has(neighbor)) {
                        const alt = distances[current] + this.graph[current][neighbor];
                        if (alt < distances[neighbor]) {
                            distances[neighbor] = alt;
                            previous[neighbor] = current;
                        }
                    }
                }
            }
        }

        const path = [];
        let cursor = end;
        while (cursor !== null) {
            path.unshift(cursor);
            cursor = previous[cursor];
        }

        return {
            distance: distances[end],
            path: path.length > 1 ? path : [start, end]
        };
    }
}

const pathfinder = new Dijkstra(campusGraph);

function init() {
    populateLocationGrids();
    setupEventListeners();
}

function setupEventListeners() {
    nameSubmit.addEventListener('click', handleNameSubmit);
    nameField.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleNameSubmit();
    });

    document.getElementById('yes-distance').addEventListener('click', () => handleDistanceChoice(true));
    document.getElementById('no-distance').addEventListener('click', () => handleDistanceChoice(false));

    document.getElementById('continue-yes').addEventListener('click', resetConversation);
    document.getElementById('continue-no').addEventListener('click', endConversation);
}

function handleNameSubmit() {
    const name = nameField.value.trim();
    if (!name) {
        alert('Please enter your name');
        return;
    }

    userName = name;
    userNameSpan.textContent = userName;
    addMessage('user', name);

    nameInput.classList.add('hidden');
    locationSelection.classList.remove('hidden');
    conversationState = 'current';

    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function populateLocationGrids() {
    const currentGrid = document.getElementById('current-location-grid');
    const destinationGrid = document.getElementById('destination-grid');

    locations.forEach(location => {
        const currentBtn = document.createElement('button');
        currentBtn.className = 'location-btn';
        currentBtn.textContent = location;
        currentBtn.addEventListener('click', () => selectCurrentLocation(location));
        currentGrid.appendChild(currentBtn);

        const destBtn = document.createElement('button');
        destBtn.className = 'location-btn';
        destBtn.textContent = location;
        destBtn.addEventListener('click', () => selectDestination(location));
        destinationGrid.appendChild(destBtn);
    });
}

function selectCurrentLocation(location) {
    currentLocation = location;
    addMessage('user', `Current location: ${location}`);

    document.querySelectorAll('#current-location-grid .location-btn').forEach(btn => {
        btn.classList.toggle('selected', btn.textContent === location);
    });

    setTimeout(() => {
        locationSelection.classList.add('hidden');
        destinationSelection.classList.remove('hidden');
        conversationState = 'destination';
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 500);
}

function selectDestination(location) {
    if (location === currentLocation) {
        alert("You're already at that location!");
        return;
    }

    destination = location;
    addMessage('user', `Destination: ${location}`);

    document.querySelectorAll('#destination-grid .location-btn').forEach(btn => {
        btn.classList.toggle('selected', btn.textContent === location);
    });

    setTimeout(() => {
        destinationSelection.classList.add('hidden');
        distanceOption.classList.remove('hidden');
        conversationState = 'distance';
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 500);
}

function handleDistanceChoice(includeDistance) {
    addMessage('user', includeDistance ? 'Yes, show distance' : 'No, just directions');

    distanceOption.classList.add('hidden');
    loading.classList.remove('hidden');
    chatMessages.scrollTop = chatMessages.scrollHeight;

    setTimeout(() => {
        const result = computeRoute(includeDistance);
        loading.classList.add('hidden');

        displayDirections(result, includeDistance);

        continueOption.classList.remove('hidden');
        conversationState = 'continue';
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 450);
}

function computeRoute(includeDistance) {
    const directionText = directions[currentLocation]?.[destination] || `Navigate from ${currentLocation} to ${destination}.`;
    const result = {
        success: true,
        start: currentLocation,
        end: destination,
        direction: directionText,
        distance: null,
        distance_km: null,
        path: []
    };

    if (includeDistance) {
        const pathResult = pathfinder.findShortestPath(currentLocation, destination);
        result.distance = pathResult.distance;
        result.distance_km = (pathResult.distance / 1000).toFixed(2);
        result.path = pathResult.path;
    }

    return result;
}

function displayDirections(result, includeDistance) {
    let html = '<div class="directions-result">';

    html += `<h3>🧭 Directions from ${result.start} to ${result.end}</h3>`;
    html += `<p>${result.direction}</p>`;

    if (includeDistance && result.distance !== null) {
        html += '<div class="distance-info">';
        html += `<strong>📏 Shortest Distance:</strong> ${result.distance} meters (${result.distance_km} km)`;
        html += '</div>';
    }

    if (includeDistance && result.path && result.path.length > 1) {
        const routeStr = result.path.join(' → ');
        html += '<div class="route-info">';
        html += `<strong>🛣️ Optimal Route:</strong> ${routeStr}`;
        html += '</div>';
    }

    html += '</div>';

    directionsResult.innerHTML = html;
    directionsResult.classList.remove('hidden');
}

function resetConversation() {
    addMessage('user', 'Yes, more directions please');

    currentLocation = '';
    destination = '';
    conversationState = 'current';

    directionsResult.classList.add('hidden');
    continueOption.classList.add('hidden');

    document.querySelectorAll('.location-btn').forEach(btn => {
        btn.classList.remove('selected');
    });

    locationSelection.classList.remove('hidden');
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function endConversation() {
    addMessage('user', 'No, thank you');
    addMessage('bot', `Thank you for using NUST Campus Navigation, ${userName}! 👋 Have a great day on campus!`);

    continueOption.classList.add('hidden');
    conversationState = 'ended';
}

function addMessage(type, text) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;

    if (type === 'bot') {
        messageDiv.innerHTML = `<strong>NUST Navigator:</strong> ${text}`;
    } else {
        messageDiv.innerHTML = `<strong>${userName}:</strong> ${text}`;
    }

    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', init);

