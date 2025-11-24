db = db.getSiblingDB(process.env.MONGO_DB || "support_db");

db.createUser({
    user: process.env.MONGO_USER || "appuser",
    pwd: process.env.MONGO_PASS || "appuserpass",
    roles: [
        { role: "readWrite", db: process.env.MONGO_DB || "support_db" }
    ]
});
