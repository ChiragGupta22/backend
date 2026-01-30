import { collectionName, connect } from "../config/dbconfig.js";
import { ObjectId } from "mongodb";

export const addTask = async (req, res) => {
  try {
    const db = await connect();
    const collection = db.collection(collectionName);
    const result = await collection.insertOne(req.body);

    res.status(200).send({ message: "Task added", result });
  } catch (error) {
    res.status(500).send({ message: "Error adding task" });
  }
};

export const getTasks = async (req, res) => {
  try {
    const db = await connect();
    const collection = db.collection(collectionName);
    const result = await collection.find().toArray();

    res.status(200).send({ message: "Task list fetch", result });
  } catch (error) {
    res.status(500).send({ message: "Error fetching tasks" });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const db = await connect();
    const id = req.params.id;
    const collection = db.collection(collectionName);

    const result = await collection.deleteOne({
      _id: new ObjectId(id),
    });

    res.status(200).send({ message: "Task deleted", result });
  } catch (error) {
    res.status(500).send({ message: "Delete error" });
  }
};

export const update = async (req, res) => {
  try {
    const db = await connect();
    const collection = db.collection(collectionName);
    const id = req.params.id;

    const result = await collection.findOne({ _id: new ObjectId(id) });

    if (!result) {
      return res.status(404).send({ message: "Task not found" });
    }

    res.status(200).send({ message: "Task fetched for update", result });
  } catch (error) {
    console.error(error);
    res.status(500).send({ message: "Error fetching task" });
  }
};

export const updateTask = async (req, res) => {
  try {
    const db = await connect();
    const collection = db.collection(collectionName);
    const { _id, ...fields } = req.body;
    const update = { $set: fields };
    const id = req.params.id;

    await collection.updateOne({ _id: new ObjectId(id) }, update);

    res.json({ message: "updated" });
  } catch (error) {
    console.error(error);
    res.status(500).send({ message: "Error updating task" });
  }
};
