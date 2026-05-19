import { useNavigate } from "react-router-dom"

function Navbar() {
  const navigate = useNavigate()

  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "15px 40px",
      background: "linear-gradient(90deg, #5b3df5, #7a4df7)",
      color: "white"
    }}>

      <div style={{ fontSize: "22px", fontWeight: "bold" }}>
        Todos
      </div>

      <div>
        <a href="#" style={{ margin: "0 10px", color: "white", textDecoration: "none" }}>Home</a>
        <a href="#" style={{ margin: "0 10px", color: "white", textDecoration: "none" }}>About</a>
        <a href="#" style={{ margin: "0 10px", color: "white", textDecoration: "none" }}>Contact</a>
      </div>

      <div>
        <button
          onClick={() => navigate("/login")}
          style={{
            padding: "8px 18px",
            borderRadius: "20px",
            border: "none",
            marginRight: "10px",
            cursor: "pointer"
          }}
        >
          Login
        </button>

        <button
          onClick={() => navigate("/register")}
          style={{
            padding: "8px 18px",
            borderRadius: "20px",
            border: "none",
            cursor: "pointer"
          }}
        >
          Register
        </button>
      </div>

    </nav>
  )
}

export default Navbar