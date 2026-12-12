<template>
  <main class="post-container">
    <h1>Post</h1>

    <!-- Show loading and error messages -->
    <p v-if="loading">Loading post...</p>

    <p v-if="error" class="error">
      {{ error }}
    </p>

    <!-- Display the selected post and allow editing its content -->
    <article v-if="post" class="post-card">
      <textarea v-model="post.body" rows="6"></textarea>

      <small>
        {{ formatDate(post.date) }}
      </small>

      <!-- Buttons for updating or deleting the post -->
      <div class="post-actions">
        <button @click="updatePost">Update</button>

        <button class="delete-button" @click="deletePost">Delete</button>
      </div>
    </article>
  </main>
</template>

<script>
import api from "../axios";

export default {
  data() {
    return {
      post: null,
      loading: false,
      error: "",
    };
  },

  // Fetch the selected post when the page is loaded
  mounted() {
    this.fetchPost();
  },

  methods: {
    // Fetch a specific post from the backend using its ID
    async fetchPost() {
      this.loading = true;
      this.error = "";

      try {
        const response = await api.get(`/posts/${this.$route.params.id}`);

        this.post = response.data;
      } catch (error) {
        this.error = "Could not load post.";
      } finally {
        this.loading = false;
      }
    },

    // Update the post content in the database
    async updatePost() {
      this.error = "";

      try {
        await api.put(`/posts/${this.$route.params.id}`, {
          body: this.post.body,
        });

        await this.$router.push("/home");
      } catch (error) {
        this.error = "Could not update post.";
      }
    },

    // Delete the selected post after user confirmation
    async deletePost() {
      if (!confirm("Are you sure you want to delete this post?")) {
        return;
      }

      this.error = "";

      try {
        await api.delete(`/posts/${this.$route.params.id}`);

        await this.$router.push("/home");
      } catch (error) {
        this.error = "Could not delete post.";
      }
    },

    // Format the post date into a readable format
    formatDate(date) {
      return new Date(date).toLocaleString();
    },
  },
};
</script>

<style scoped>
.post-container {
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

.post-card small {
  display: block;
  color: #888;
  margin-top: 15px;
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

.delete-button {
  background: #e74c3c;
}

.error {
  color: red;
}
</style>
