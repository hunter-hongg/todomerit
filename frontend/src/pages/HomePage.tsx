import { Layout, Typography, } from "antd";
import { useEffect, useState } from "react";
import axios from "axios";

const { Title } = Typography;

const { Header, Content } = Layout;function HomePage() {
  const description = "TodoMerit - Add merit to your todo app";
  const [status, setStatus] = useState("");
  const [ok, setOk] = useState(false);
  useEffect(() => {
    axios.get("http://localhost:9005/api/status").then(response => {
      setStatus(response.data.status);
      setOk(true);
    }).catch(
      (error: unknown) => {
        console.error(error);
        setStatus("Error");
        setOk(false);
      }
    );
  }, [])
  return (
    <Layout className="layout" style={{ minHeight: "100vh" }}>
      <Header
        style={{
          display: "flex",
          alignItems: "center",
          color: "white",
          backgroundColor: "#111111aa",
        }}
      >
        <div style={{ fontSize: "22px", fontWeight: "bold" }}>TodoMerit</div>
        <div style={{ fontSize: "18px", marginLeft: "auto" }}>
          {description}
        </div>
      </Header>
      <Content style={{ padding: "30px", backgroundColor: "#32363d" }}>
        <Title level={2} style={{ color: ok ? "green" : "red" }}>Server Status: {status || "Loading..."}</Title>
      </Content>
    </Layout>
  );
}

export default HomePage;