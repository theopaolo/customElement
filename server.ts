import index from "./index.html";

Bun.serve({
  port: 8888,
  routes: {
    "/": index,
  },
});

console.log("Server running at http://localhost:8888");
