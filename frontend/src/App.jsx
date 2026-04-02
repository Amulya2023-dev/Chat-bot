import ChatBox from "./components/ChatBox";

export default function App() {
  return (
    <div style={{ 
      display: "flex", 
      justifyContent: "center", 
      alignItems: "center", 
      minHeight: "100vh", 
      backgroundColor: "#eef2f5",
      fontFamily: "'Inter', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
      margin: 0,
      padding: 0
    }}>
      <ChatBox />
    </div>
  );
}