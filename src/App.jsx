import { useState, useRef } from "react";
import { FaHeart } from "react-icons/fa";
import sevara from "./assets/sevara.jpg";
import komila from "./assets/komila.jpg";
import abu from "./assets/abdurahmon.jpg";
import jahon from "./assets/jahongir.jpg";
import rozimat from "./assets/rozimat.jpg";
import mirjalol from "./assets/mirjalol.jpg";
import xafiz from "./assets/xafiz.webp"
import aziz from "./assets/aziz.jpg"
import "./App.css";

function App() {
  const [users, setUsers] = useState([
    { id: 1, name: "Sevara", age: 19, image: sevara, job: "Frontend Developer", city: "Chirchiq", isOnline: true, createdAt: new Date().toISOString() },
    { id: 2, name: "Komila", age: 22, image: komila, job: "Frontend Developer", city: "Parkent", isOnline: false, createdAt: new Date().toISOString() },
    { id: 3, name: "Farzona", age: 16, image: null, job: "Frontend Developer", city: "Boka", isOnline: true, createdAt: new Date().toISOString() },
    { id: 4, name: "Abdurahmon", age: 18, image: abu, job: "Frontend Developer", city: "Nurafshon", isOnline: true, createdAt: new Date().toISOString() },
    { id: 5, name: "Mirjalol", age: 16, image: mirjalol, job: "Frontend Developer", city: "Parkent", isOnline: false, createdAt: new Date().toISOString() },
    { id: 6, name: "Nurdavlat", age: 22, image: null, job: "Frontend Developer", city: "Toshkent", isOnline: false, createdAt: new Date().toISOString() },
    { id: 7, name: "Shahzod", age: 23, image: null, job: "Frontend Developer", city: "Qoraqalpog'iston", isOnline: true, createdAt: new Date().toISOString() },
    { id: 8, name: "Xafiz", age: 23, image: xafiz, job: "Frontend Developer", city: "Samarqand", isOnline: true, createdAt: new Date().toISOString() },
    { id: 9, name: "Jahongir", age: 15, image: jahon, job: "Frontend Developer", city: "Yangiyol", isOnline: false, createdAt: new Date().toISOString() },
    { id: 10, name: "Rozimat", age: 19, image: rozimat, job: "Frontend Developer", city: "Toshkent", isOnline: true, createdAt: new Date().toISOString() },
    { id: 11, name: "Azizbek", age: 16, image: aziz, job: "Frontend Developer", city: "Toshkent", isOnline: true, createdAt: new Date().toISOString() },
  ]);

  const [search, setSearch] = useState("");
  const [likedIds, setLikedIds] = useState([]);
  const fileInputRef = useRef(null);

  const toggleLike = (id) => {
    setLikedIds((prev) =>
      prev.includes(id)
        ? prev.filter((i) => i !== id)
        : [...prev, id]
    );
  };

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  const favoriteUsers = users.filter((user) =>
    likedIds.includes(user.id)
  );

  return (
    <div className="container">
      <h1 className="title">Users ({users.length})</h1>

      {/* SEARCH */}
      <div className="controls">
        <input
          type="text"
          placeholder="Search user..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </div>

      {/* FAVORITES */}
      {favoriteUsers.length > 0 && (
        <>
          <h2 className="section-title">
            Favorites ({favoriteUsers.length})
          </h2>
          <div className="grid">
            {favoriteUsers.map((user) => (
              <div key={user.id} className="card">
                <button
                  onClick={() => toggleLike(user.id)}
                  className="heart-btn active"
                >
                  <FaHeart />
                </button>

                {user.isOnline && <span className="online-dot"></span>}

                <img
                  src={
                    user.image
                      ? user.image
                      : `https://ui-avatars.com/api/?name=${user.name}&background=random`
                  }
                  alt={user.name}
                />

                <h3>{user.name}</h3>
                <p>Age: {user.age}</p>
                <p>{user.job}</p>
                <p>{user.city}</p>
              </div>
            ))}
          </div>
        </>
      )}

      {/* ALL USERS */}
      <h2 className="section-title">All Users</h2>
      <div className="grid">
        {filteredUsers.map((user) => {
          const isLiked = likedIds.includes(user.id);

          return (
            <div key={user.id} className="card">
              <button
                onClick={() => toggleLike(user.id)}
                className={`heart-btn ${isLiked ? "active" : ""}`}
              >
                <FaHeart />
              </button>

              {user.isOnline && <span className="online-dot"></span>}

              <img
                src={
                  user.image
                    ? user.image
                    : `https://ui-avatars.com/api/?name=${user.name}&background=random`
                }
                alt={user.name}
              />

              <h3>{user.name}</h3>
              <p>Age: {user.age}</p>
              <p>{user.job}</p>
              <p>{user.city}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App;