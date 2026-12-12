import { createRouter, createWebHistory } from "vue-router";

// Import all page components
import Login from "../views/Login.vue";
import Signup from "../views/Signup.vue";
import Home from "../views/Home.vue";
import Contacts from "../views/Contacts.vue";
import AddPost from "../views/AddPost.vue";
import Post from "../views/Post.vue";

// Import the authentication check function
import { authenticated } from "../auth";

// Define the routes and their access requirements
const routes = [
  {
    path: "/",
    name: "Login",
    component: Login,
  },
  {
    path: "/signup",
    name: "Signup",
    component: Signup,
  },
  {
    path: "/home",
    name: "Home",
    component: Home,
    meta: { requiresAuth: true },
  },
  {
    path: "/contacts",
    name: "Contacts",
    component: Contacts,
  },
  {
    path: "/add-post",
    name: "AddPost",
    component: AddPost,
    meta: { requiresAuth: true },
  },
  {
    path: "/post/:id",
    name: "Post",
    component: Post,
    meta: { requiresAuth: true },
  },
];

// Create the router using browser history
const router = createRouter({
  history: createWebHistory(),
  routes,
});

// Check authentication before opening protected pages
router.beforeEach(async (to) => {
  // Check if the requested page requires authentication
  if (to.meta.requiresAuth) {
    const isAuthenticated = await authenticated();

    // Redirect unauthenticated users to the login page
    if (!isAuthenticated) {
      return "/";
    }
  }

  // Allow navigation if authentication is not required or is successful
  return true;
});

export default router;
