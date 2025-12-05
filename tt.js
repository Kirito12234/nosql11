// 1. SELECT DATABASE

use db_api_dev;


// 2. SHOW DATABASES

show dbs;



// 3. CREATE (INSERT DOCUMENTS)


// Insert one document
db.users.insertOne({
    name: "Hari",
    age: 20
});

// Insert multiple documents
db.users.insertMany([
    { name: "mary", age: 30 },
    { name: "doe", age: 40 }
]);



// 4. READ (QUERY DOCUMENTS)


// Find all
db.users.find();

// Find with filter
db.users.find({ age: { $gt: 25 } });

db.users.findOne({age:{$inc:1}})

db.users.aggregate()
    .match({})
    .project({})
    .sort({_id:-1})
    .limit(0)

// Find one
db.users.findOne({ name: "Hari" });

// Projection: return only selected fields
db.users.find(
    { age: { $gt: 20 } },
    { name: 1, _id: 0 }
);



// 5. UPDATE (MODIFY DOCUMENTS)


// Update one document
db.users.updateOne(
    { name: "Hari" },            
    { $set: { age: 21 } }        
);

// Update many documents
db.users.updateMany(
    { age: { $gt: 25 } },        
    { $inc: { age: 1 } }         
);


// 6. DELETE (REMOVE DOCUMENTS)
-

// Delete one
db.users.deleteOne({ name: "doe" });

// Delete many
db.users.deleteMany({ age: { $gt: 35 } });

// Update
db.users.updateOne(
    {"name":"hari"},
    {$set:{"age":100,"isActive":true}}
    );
    


// -----------------------------
// 7. DROP COLLECTION OR DATABASE
// -----------------------------

// Drop entire collection
// db.users.drop();

// Drop entire database
// db.dropDatabase();
*