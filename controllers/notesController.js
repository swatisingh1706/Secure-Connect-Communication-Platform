const { ObjectId } = require("mongodb");
const { getDB } = require("../config/db");
const noteEvents = require("../events/noteEvents");

// Get all notes of logged-in user
const getNotes = async (req, res) => {
  try {
    const notes = await getDB()
      .collection("notes")
      .find({ userId: req.user.userId })
      .sort({ createdAt: -1 })
      .toArray();

    res.status(200).json({
      success: true,
      notes
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Create a new note
const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({
        success: false,
        message: "Title and content are required."
      });
    }

    const note = {
      title,
      content,
      userId: req.user.userId,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const result = await getDB()
      .collection("notes")
      .insertOne(note);

    noteEvents.emit("noteCreated", {
      userId: req.user.userId,
      noteId: result.insertedId.toString()
    });

    res.status(201).json({
      success: true,
      message: "Note created successfully.",
      note: { ...note, _id: result.insertedId }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update an existing note
const updateNote = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content } = req.body;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid note ID."
      });
    }

    if (!title || !content) {
      return res.status(400).json({
        success: false,
        message: "Title and content are required."
      });
    }

    const result = await getDB().collection("notes").updateOne(
      {
        _id: new ObjectId(id),
        userId: req.user.userId
      },
      {
        $set: {
          title,
          content,
          updatedAt: new Date()
        }
      }
    );

    if (!result.matchedCount) {
      return res.status(404).json({
        success: false,
        message: "Note not found."
      });
    }

    noteEvents.emit("noteUpdated", {
      userId: req.user.userId,
      noteId: id
    });

    res.status(200).json({
      success: true,
      message: "Note updated successfully."
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Delete an existing note
const deleteNote = async (req, res) => {
  try {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid note ID."
      });
    }

    const result = await getDB().collection("notes").deleteOne({
      _id: new ObjectId(id),
      userId: req.user.userId
    });

    if (!result.deletedCount) {
      return res.status(404).json({
        success: false,
        message: "Note not found."
      });
    }

    noteEvents.emit("noteDeleted", {
      userId: req.user.userId,
      noteId: id
    });

    res.status(200).json({
      success: true,
      message: "Note deleted successfully."
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getNotes,
  createNote,
  updateNote,
  deleteNote
};