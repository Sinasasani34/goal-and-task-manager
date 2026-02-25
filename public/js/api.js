const API = "http://localhost:3000/api";

fetch(`${API}/goals`, {
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});
