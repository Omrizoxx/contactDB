const { MongoClient, ObjectId } = require("mongodb");

// Use MongoDB Atlas connection string directly
const uri = "mongodb+srv://omaradan091_db_user:BZoGm1C3EIJAw1Ie@contact.jv2lriy.mongodb.net/";

async function main() {
    const client = new MongoClient(uri, {
        serverSelectionTimeoutMS: 5000, // 5 second timeout
        connectTimeoutMS: 10000, // 10 second timeout
    });

    try {
        await client.connect();
        console.log("Connected to MongoDB successfully");
        console.log(`Connected to: ${uri}`);

        const db = client.db("contact");
        const collection = db.collection("contactlist");

        // Clear existing data to avoid duplicates
        await collection.deleteMany({});
        console.log("Cleared existing contacts");

        // 1) Insert the documents
        const insertResult = await collection.insertMany([
            { lastName: "Ben", firstName: "Moris", email: "ben@gmail.com", age: 26 },
            { lastName: "Kefi", firstName: "Seif", email: "kefi@gmail.com", age: 15 },
            { lastName: "Emilie", firstName: "brouge", email: "emilie.b@gmail.com", age: 40 },
            { lastName: "Alex", firstName: "brown", age: 4 },
            { lastName: "Denzel", firstName: "Washington", age: 3 }
        ]);

        console.log(`${insertResult.insertedCount} contacts inserted successfully!`);

        // 2) Display all contacts
        console.log("\nAll Contacts:");
        const allContacts = await collection.find().toArray();
        console.table(allContacts);

        // 3) Display info of one person using ID
        const onePerson = await collection.findOne(); 
        if (onePerson) {
            console.log("\nSingle Contact by ID:");
            console.log(`ID: ${onePerson._id}`);
            console.log(`Name: ${onePerson.firstName} ${onePerson.lastName}`);
            console.log(`Email: ${onePerson.email || 'N/A'}`);
            console.log(`Age: ${onePerson.age}`);
        }

        // 4) Display contacts with age > 18
        console.log("\nContacts with age > 18:");
        const adults = await collection.find({ age: { $gt: 18 } }).toArray();
        console.table(adults);

        // 5) Display contacts with age > 18 and name containing "ah"
        console.log('\nContacts with age > 18 and name containing "ah":');
        const filteredContacts = await collection
            .find({
                age: { $gt: 18 },
                $or: [
                    { firstName: /ah/i },
                    { lastName: /ah/i }
                ]
            })
            .toArray();
        
        if (filteredContacts.length > 0) {
            console.table(filteredContacts);
        } else {
            console.log("No contacts found matching the criteria");
        }

        // 6) Change the contact's first name from "Kefi Seif" to "Kefi Anis"
        const updateResult = await collection.updateOne(
            { lastName: "Kefi", firstName: "Seif" },
            { $set: { firstName: "Anis" } }
        );
        
        if (updateResult.matchedCount > 0) {
            console.log("\nUpdated Kefi Seif → Kefi Anis");
        } else {
            console.log("\nNo contact found to update");
        }

        // 7) Delete contacts with age < 5
        const deleteResult = await collection.deleteMany({ age: { $lt: 5 } });
        console.log(`Deleted ${deleteResult.deletedCount} contacts with age < 5`);

        // 8) Display all contacts after deletion
        console.log("\nFinal Contacts List:");
        const finalContacts = await collection.find().toArray();
        console.table(finalContacts);

        console.log("\nAll operations completed successfully!");

    } catch (error) {
        console.error("Error occurred:", error.message);
        
        if (error.name === 'MongoServerSelectionError') {
            console.error("Make sure MongoDB is running on your system");
            console.error("For local MongoDB: mongod");
            console.error("For MongoDB Atlas: Check your connection string");
        }
        
        process.exit(1);
    } finally {
        await client.close();
        console.log("MongoDB connection closed");
    }
}

// Handle unhandled promise rejections
process.on('unhandledRejection', (error) => {
    console.error('Unhandled Promise Rejection:', error);
    process.exit(1);
});

// Run the main function
main().catch(console.error);
