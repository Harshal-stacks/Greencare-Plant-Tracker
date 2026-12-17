GreenCare – Plant Care Tracker
GreenCare is a simple web-based plant care tracker developed as a college case-study project for the Web Fundamentals (HTML, CSS and JavaScript) subject. It helps users view plant information, check watering schedules and identify plants that need watering.

Features
- Displays plant name, type, sunlight requirement and next watering date.
- Searches plants by name or type.
- Sorts plants by next watering date or name.
- Shows whether watering is overdue, due today or scheduled for a future date.
- Displays total plant count and the number of plants that need watering.
- Shows detailed information when a plant card is selected.
- Loads plant records from a local JSON file using the JavaScript Fetch API.
- Uses a responsive layout for smaller screens.

Technologies Used
- HTML – page structure
- CSS – styling and responsive layout
- JavaScript – search, sorting, date calculations and page interactions
- JSON – local plant data
- Fetch API – loads the plant data from plants.json

Project Structure
GreenCare/
├── index.html
├── style.css
├── script.js
├── plants.json
└── README.md

Keep these filenames and place all four project files in the same folder. The HTML file links to style.css and script.js, while the JavaScript file fetches plants.json.
Run the Project

Because the project loads plants.json with fetch(), run it through a local development server instead of opening index.html directly.
Using VS Code Live Server
1. Open the project folder in Visual Studio Code.
2. Install the Live Server extension, if it is not already installed.
3. Right-click index.html.
4. Select Open with Live Server.
5. The GreenCare webpage will open in your browser.

How Watering Status Is Calculated
Each plant record contains a lastWatered date and a wateringGap value in days.
1. JavaScript reads the plant's last-watered date.
2. It adds the watering gap to calculate the next watering date.
3. It compares that date with the current date.
4. If the next watering date has passed, the status is Watering overdue.
5. If the next watering date is today, the status is Water today.
6. Otherwise, the page shows the number of days remaining.
Plant Data

Plant information is stored in plants.json. Each plant includes an ID, name, type, sunlight requirement, watering gap and last-watered date. The data can be edited in that file to add or update plants, provided the JSON format is kept valid.
Note

This project uses a local JSON file as its data source. The Fetch API is used to load that file; the project does not connect to an external plant-care API or online database.
