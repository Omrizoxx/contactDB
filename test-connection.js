const { MongoClient } = require("mongodb");

async function testConnection() {
    // Use MongoDB Atlas connection string directly
    const uri = "mongodb+srv://omaradan091_db_user:BZoGm1C3EIJAw1Ie@contact.jv2lriy.mongodb.net/";
    
    console.log("Testing MongoDB connection...");
    console.log(`Connection string: ${uri}`);
    
    const client = new MongoClient(uri, {
        serverSelectionTimeoutMS: 5000,
        connectTimeoutMS: 10000,
    });

    try {
        await client.connect();
        console.log("MongoDB connection successful!");
        
        // Test basic operations
        const db = client.db("contact");
        const collection = db.collection("contactlist");
        
        // Insert a test document
        const result = await collection.insertOne({ test: "Hello MongoDB!", timestamp: new Date() });
        console.log("Test document inserted:", result.insertedId);
        
        // Find the test document
        const doc = await collection.findOne({ _id: result.insertedId });
        console.log("Test document retrieved:", doc);
        
        // Clean up
        await collection.deleteOne({ _id: result.insertedId });
        console.log("Test document cleaned up");
        
        console.log("All tests passed! Your MongoDB connection is working perfectly.");
        
    } catch (error) {
        console.error("Connection failed:", error.message);
        
        if (error.name === 'MongoServerSelectionError') {
            console.error("\nTroubleshooting tips:");
            console.error("1. Make sure MongoDB is running");
            console.error("2. Check your connection string");
            console.error("3. For local MongoDB: run 'mongod' command");
            console.error("4. For Atlas: check your connection string and network");
        }
        
    } finally {
        await client.close();
        console.log("Connection closed");
    }
}

testConnection().catch(console.error);
