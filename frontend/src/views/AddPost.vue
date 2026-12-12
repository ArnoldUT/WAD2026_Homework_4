<template>
  <main class="add-post-container">
    <h1>Add Post</h1>

    <div class="post-card">
      <!-- Form for creating a new post -->
      <form @submit.prevent="addPost">
        <label for="body">Post Body</label>

        <textarea
          id="body"
          v-model="body"
          rows="6"
          placeholder="Write your post here..."
          required
        ></textarea>

        <!-- Display error messages -->
        <p v-if="error" class="error">
          {{ error }}
        </p>

        <!-- Buttons for adding a post or returning to the home page -->
        <div class="post-actions">
          <button type="submit" :disabled="loading">
            {{ loading ? "Adding..." : "Add Post" }}
          </button>

          <button
            type="button"
            class="cancel-button"
            @click="$router.push('/home')"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  </main>
</template>

<script>
import api from "../axios";

export default {
  data() {
    return {
      body: "",
      loading: false,
      error: "",
    };
  },

  methods: {
    // Validate the post content and send it to the backend
    async addPost() {
      // Prevent users from submitting an empty post
      if (!this.body.trim()) {
        this.error = "Post cannot be empty.";
        return;
      }

      this.loading = true;
      this.error = "";

      try {
        // Save the new post in the database
        await api.post("/posts", {
          body: this.body.trim(),
        });

        // Return to the home page after adding the post
        await this.$router.push("/home");
      } catch (error) {
        this.error = "Could not add post.";
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>

<style scoped>
.add-post-container {
  max-width: 950px;
  margin: 40px auto;
  padding: 0 20px;
}

h1 {
  color: #263449;
  margin-bottom: 30px;
}

.post-card {
  background: white;
  padding: 22px;
  border-radius: 10px;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.07);
}

label {
  display: block;
  margin-bottom: 10px;
  font-weight: bold;
  color: #263449;
}

textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-family: inherit;
  font-size: 16px;
  box-sizing: border-box;
  resize: vertical;
}

.post-actions {
  display: flex;
  gap: 10px;
  margin-top: 20px;
}

button {
  padding: 10px 15px;
  background: #263449;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.cancel-button {
  background: #7f8c8d;
}

.error {
  color: red;
}
</style>
