//splashpage.js
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function SplashPage() {
  const [dots, setDots] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    let dotCount = 0;

    const dotInterval = setInterval(() => {
      dotCount = (dotCount + 1) % 4;
      setDots(".".repeat(dotCount));
    }, 500);

    const timer = setTimeout(() => {
      clearInterval(dotInterval);
      navigate("/home");
    }, 3000);

    return () => {
      clearInterval(dotInterval);
      clearTimeout(timer);
    };
  }, [navigate]);

  const styles = {
    container: {
      height: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      background: "#f6f6f0",
      fontFamily: "Segoe UI, sans-serif",
      textAlign: "center"
    },

    logo: {
      fontSize: "100px",
      marginBottom: "30px"
    },

    title: {
      fontSize: "42px",
      marginBottom: "10px"
    },

    subtitle: {
      fontSize: "24px"
    },

    spinner: {
      width: "80px",
      height: "80px",
      border: "8px solid black",
      borderTop: "8px solid white",
      borderRadius: "50%",
      margin: "30px auto",
      animation: "spin 1s linear infinite"
    },

    loading: {
      fontSize: "20px"
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.logo}>📝</div>

      <h1 style={styles.title}>My Personal Blogsite</h1>
      <h2 style={styles.subtitle}>Writing a Poem</h2>

      <div style={styles.spinner}></div>

      <div style={styles.loading}>
        Loading{dots}
      </div>

      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
}

export default SplashPage;

