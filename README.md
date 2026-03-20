# Hyrule Recipe Book

A recipe reference app for *The Legend of Zelda: Breath of the Wild*. Browse and search all in-game cooking recipes, filterable by category.

## Tech Stack

**Frontend**
- React (Vite)
- CSS with custom properties

**Backend**
- Python / Flask
- Flask-CORS

## Getting Started

### Prerequisites
- Python 3.12+
- Node.js 22+

### Backend

```bash
# Create and activate virtual environment
python -m venv .venv
source .venv/Scripts/activate  # Windows (Git Bash)
source .venv/bin/activate       # Mac/Linux

# Install dependencies
pip install -r requirements.txt

# Start the Flask server
flask run
```

The API will be available at `http://localhost:5000`.

### Frontend

```bash
cd client

# Install dependencies
npm install

# Create environment file
cp .env.example .env.development

# Start the dev server
npm run dev
```

The app will be available at `http://localhost:5173`.


## Running with Docker

```bash
docker compose up
```