# MongoDB Contact Management Application

A Node.js application that demonstrates various MongoDB operations including CRUD operations, queries, and data manipulation.

## Features

- ✅ Insert multiple contacts
- ✅ Display all contacts
- ✅ Find contacts by criteria
- ✅ Update contact information
- ✅ Delete contacts based on conditions
- ✅ Comprehensive error handling
- ✅ Beautiful console output with emojis

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)

## Installation

1. Clone or download this project
2. Install dependencies:
   ```bash
   npm install
   ```

## Configuration

### Option 1: Local MongoDB
1. Make sure MongoDB is running locally:
   ```bash
   mongod
   ```
2. The application will connect to `mongodb://localhost:27017` by default

### Option 2: MongoDB Atlas
1. Set your MongoDB Atlas connection string as an environment variable:
   ```bash
   # Windows PowerShell
   $env:MONGODB_URI="mongodb+srv://username:password@cluster.mongodb.net/database"
   
   # Windows Command Prompt
   set MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database
   ```

## Usage

Run the application:
```bash
npm start
```

Or directly with Node:
```bash
node index.js
```

## What the Application Does

1. **Connects** to MongoDB database
2. **Inserts** 5 sample contacts with various attributes
3. **Displays** all contacts in a formatted table
4. **Shows** details of a single contact
5. **Filters** contacts by age (>18) and displays them
6. **Searches** for contacts with age >18 and names containing "ah"
7. **Updates** a contact's first name from "Seif" to "Anis"
8. **Deletes** contacts with age <5
9. **Displays** the final list of contacts

## Database Structure

The application uses:
- **Database**: `contact`
- **Collection**: `contactlist`

## Sample Data

The application inserts these sample contacts:
- Ben Moris (26 years, ben@gmail.com)
- Kefi Seif (15 years, kefi@gmail.com)
- Emilie brouge (40 years, emilie.b@gmail.com)
- Alex brown (4 years)
- Denzel Washington (3 years)

## Error Handling

The application includes comprehensive error handling for:
- Connection failures
- MongoDB server selection errors
- Unhandled promise rejections
- General operation errors

## Output

The application provides colorful, emoji-enhanced console output to make it easy to follow the operations being performed.

## Troubleshooting

### Connection Issues
- Ensure MongoDB is running (`mongod` command)
- Check your connection string
- Verify network connectivity for Atlas connections

### Permission Issues
- Ensure your MongoDB user has read/write permissions
- Check firewall settings

## License

ISC
