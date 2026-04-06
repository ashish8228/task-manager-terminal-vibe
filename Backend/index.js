import express from "express";
import { connection, collectionName } from "./dbconfig.js";
import { ObjectId } from "mongodb";
import cors from "cors"

const app = express();

app.use(express.json());
app.use(cors())

app.post("/add-task", async (req, res) => {
    try {
        const task = req.body;
        if (!task) return res.status(400).send({ message: "Task is required", success: false });

        const db = await connection();
        const collection = db.collection(collectionName);
        const result = await collection.insertOne(task);

        res.status(201).send({ message: "Task added", success: true, data: result });
    } catch (err) {
        res.status(500).send({ message: "Server error", success: false, error: err.message });
    }
});


app.get("/tasks", async (req, res) => {
    try {
        const db = await connection();
        const collection = db.collection(collectionName);

        const tasks = await collection.find().toArray();

        res.send({
            success: true,
            data: tasks
        });

    } catch (err) {
        res.status(500).send({
            success: false,
            error: err.message
        });
    }
});

app.delete("/delete/:id", async (req, res) => {
    try {
        const db = await connection();
        const collection = db.collection(collectionName);
        const tasks = await collection.deleteOne({_id: new ObjectId(req.params.id)});

        res.send({
            success: true,
            data: tasks
        });

    } catch (err) {
        res.status(500).send({
            success: false,
            error: err.message
        });
    }
});


app.listen(4000, () => console.log("Server running on port 4000"));