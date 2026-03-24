const express = require("express");
const app = express();
require("dotenv").config();

const { initializeDatabase } = require("./db/db.connect.js");
const Recipe = require("./models/recipes.models.js");

app.use(express.json());

initializeDatabase();

//Add or create receipes.
async function createRecipes(newRecipe) {
  try {
    const newRecipes = new Recipe(newRecipe);
    const saveRecipes = await newRecipes.save();
    console.log("Successfully added recipe.", saveRecipes);
    return saveRecipes;
  } catch (error) {
    console.log(error);
  }
}

app.post("/recipes", async (req, res) => {
  try {
    const createRecipe = await createRecipes(req.body);
    res.status(201).json({
      message: "Recipe added successfully",
      createdRecipe: createRecipe,
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch recipes." });
  }
});

//fetch all receipes.
async function getAllRecipes() {
  try {
    const allRecipes = await Recipe.find();
    return allRecipes;
  } catch (error) {
    console.log(error);
  }
}

app.get("/recipes", async (req, res) => {
  try {
    const getRecipes = await getAllRecipes();
    if (getRecipes != 0) {
      res.json(getRecipes);
    } else {
      res.status(404).json({ error: "Recipes not found." });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch recipes." });
  }
});

//Fetch recipe with title.
async function getByTitle(recipeTitle) {
  try {
    const byTitle = await Recipe.findOne({ title: recipeTitle });
    return byTitle;
  } catch (error) {
    console.log(error);
  }
}

app.get("/recipes/title/:recipeTitle", async (req, res) => {
  try {
    const recipeByTitle = await getByTitle(req.params.recipeTitle);
    if (recipeByTitle) {
      res.json(recipeByTitle);
    } else {
      res.status(404).json({ error: "Recipe not found." });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch recipes." });
  }
});

//Fetch recipe by author.
async function recipeByAuthor(byAuthor) {
  try {
    const recipeAuthor = await Recipe.find({ author: byAuthor });
    return recipeAuthor;
  } catch (error) {
    console.log(error);
  }
}

app.get("/recipes/author/:recipeAuthor", async (req, res) => {
  try {
    const recipesByAuthor = await recipeByAuthor(req.params.recipeAuthor);
    if (recipesByAuthor) {
      res.json(recipesByAuthor);
    } else {
      res.status(404).json({ error: "Recipe not found." });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch recipe." });
  }
});

//Fetch recipe with Difficulty level.
async function recipeByDifficultyLevel(difficultyLevel) {
  try {
    const recipeDifficulty = await Recipe.find({ difficulty: difficultyLevel });
    console.log(recipeDifficulty);
    return recipeDifficulty;
  } catch (error) {
    console.log(error);
  }
}

app.get("/recipes/difficulty/:recipeDifficulty", async (req, res) => {
  try {
    const recipeDiff = await recipeByDifficultyLevel(
      req.params.recipeDifficulty,
    );
    if (recipeDiff) {
      res.json(recipeDiff);
    } else {
      res.status(404).json({ error: "Recipe not found." });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch recipe." });
  }
});

//Update the difficulty level with Id.
async function updateDifficultyLevel(recipeId, dataToUpdate) {
  try {
    const recipeUpdate = await Recipe.findByIdAndUpdate(
      recipeId,
      dataToUpdate,
      { new: true },
    );
    return recipeUpdate;
  } catch (error) {
    console.log(error);
  }
}

app.post("/recipes/:recipeId", async (req, res) => {
  try {
    const updateDifficulty = await updateDifficultyLevel(
      req.params.recipeId,
      req.body,
    );
    if (updateDifficulty) {
      res.status(200).json({
        message: "Recipe updated successfully.",
        updatedRecipe: updateDifficulty,
      });
    } else {
      res.status(404).json({ error: "Recipe not found." });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to update recipes." });
  }
});

//Update with title.
async function updateWithRecipeTitle(recipeTitle, dataToUpdate) {
  try {
    const recipeWithTitle = await Recipe.findOneAndUpdate(
      { title: recipeTitle },
      dataToUpdate,
      { new: true },
    );
    return recipeWithTitle;
  } catch (error) {
    console.log(error);
  }
}

app.post("/recipes/title/:recipeTitle", async (req, res) => {
  try {
    const recipeTitle = await updateWithRecipeTitle(
      req.params.recipeTitle,
      req.body,
    );
    if (recipeTitle) {
      res.status(200).json({
        message: "Recipe updated successfully.",
        recipeUpdated: recipeTitle,
      });
    } else {
      res.status(404).json({ error: "Recipe not found." });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to update recipe." });
  }
});

//Delete Recipe.
async function deleteRecipe(recipeId) {
  try {
    const deleteRecipeWithId = await Recipe.findByIdAndDelete(recipeId);
    console.log(deleteRecipeWithId);
    return deleteRecipeWithId;
  } catch (error) {
    console.log(error);
  }
}

app.delete("/recipes/:recipeId", async (req, res) => {
  try {
    const deleteRecipeWithId = await deleteRecipe(req.params.recipeId);
    if (deleteRecipeWithId) {
      res.status(200).json({ message: "Recipe deleted successfully." });
    } else {
      res.status(404).json({ error: "Recipe not found." });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to delete recipe." });
  }
});

const PORT = process.env.PORT || 5500;
app.listen(PORT, () => {
  console.log("Server is listening.");
});
