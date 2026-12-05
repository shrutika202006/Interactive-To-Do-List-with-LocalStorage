# Interactive To-Do List

A responsive task manager built with HTML, CSS and vanilla JavaScript.

## Features
- Add tasks using the Add button or Enter key
- Mark tasks as completed or active
- Delete individual tasks
- Filter All, Active and Done tasks
- Clear all completed tasks
- Show remaining and total task counts
- Persist tasks across reloads with localStorage

## Run locally
1. Extract the project folder.
2. Open the folder in VS Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.
4. Alternatively, run `python -m http.server 8000` in the project folder and visit http://localhost:8000.

## How data persistence works
The app stores the `tasks` array as JSON in browser localStorage using `JSON.stringify()` whenever the task list changes. On startup, `loadTasks()` reads the saved string, converts it back into an array with `JSON.parse()` inside a try/catch block, and then `renderTasks()` rebuilds the list from that array. The browser stores this data locally for the same browser and website origin.

## Files
- `index.html` — page structure and form
- `style.css` — responsive design
- `app.js` — task state, DOM rendering, events and localStorage


tools technology
 vs code 
