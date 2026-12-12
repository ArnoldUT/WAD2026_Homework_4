<template>
  <main class="home-container">
    <div class="page-heading">
      <h1>All Posts</h1>

      <!-- Buttons for managing posts and logging out -->
      <div class="actions">
        <button @click="$router.push('/add-post')">Add Post</button>

        <button class="delete-button" @click="deleteAll">Delete All</button>

        <button class="logout-button" @click="logout">Logout</button>
      </div>
    </div>

    <!-- Show loading message while fetching posts -->
    <p v-if="loading">Loading posts...</p>

    <!-- Display error messages -->
    <p v-if="error" class="error">
      {{ error }}
    </p>

    <!-- Display all posts and allow users to open them -->
    <div
      v-for="post in posts"
      :key="post.id"
      class="post-card"
      @click="$router.push('/post/' + post.id)"
    >
      <p>{{ post.body }}</p>

      <small>
        {{ formatDate(post.date) }}
      </small>
    </div>

    <!-- Show a message when there are no posts -->
    <p v-if="!loading && posts.length === 0">No posts available.</p>
  </main>
</template>

<script>
import api from "../axios";

export default {
  data() {
    return {
      posts: [],
      loading: false,
      error: "",
    };
  },

  // Fetch posts when the page is loaded
  mounted() {
    this.fetchPosts();
  },

  methods: {
    // Fetch all posts from the backend
    async fetchPosts() {
      this.loading = true;
      this.error = "";

      try {
        const response = await api.get("/posts");
        this.posts = response.data;
      } catch (error) {
        this.error = "Could not load posts.";
      } finally {
        this.loading = false;
      }
    },

    // Delete all posts after user confirmation
    async deleteAll() {
      if (!confirm("Are you sure you want to delete all posts?")) {
        return;
      }

      try {
        await api.delete("/posts");
        this.posts = [];
      } catch (error) {
        this.error = "Could not delete posts.";
      }
    },

    // Log out the user and redirect to the login page
    async logout() {
      try {
        await api.post("/logout");
      } finally {
        await this.$router.push("/");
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
.home-container {
  max-width: 950px;
  margin: 40px auto;
  padding: 0 20px;
}

.page-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
  margin-bottom: 30px;
}

.page-heading h1 {
  color: #263449;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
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

.logout-button {
  background: #7f8c8d;
}

.post-card {
  background: white;
  padding: 22px;
  margin-bottom: 18px;
  border-radius: 10px;
  cursor: pointer;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.07);
}

.post-card:hover {
  transform: translateY(-2px);
}

.post-card small {
  display: block;
  color: #888;
  margin-top: 15px;
}

.error {
  color: red;
}
</style>
