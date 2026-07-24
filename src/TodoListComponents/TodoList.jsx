import Container from "@mui/material/Container";
import Hearder from "./Header";
import Footer from "./Footer";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import TasksList from "./TasksList";
import { useState } from "react";

export default function TodoList() {
  let sx = {
    "&.Mui-selected": {
      color: "primary.Button",
    },
    fontWeight: "normal",
    fontSize: "30px",
  };

  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Container
      maxWidth="md"
      className="container"
      sx={{ bgcolor: "primary.main", overflow: "scroll", maxHeight: "90vh" }}
    >
      <Hearder title="مهماتي" />

      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs
          variant="fullWidth"
          value={value}
          onChange={handleChange}
          aria-label="basic tabs example"
        >
          <Tab label="كل المهمات" id="simple-tab-0" sx={sx} />
          <Tab label="المنجزة" id="simple-tab-1" sx={sx} />
          <Tab label="الغير منجزة" id="simple-tab-2" sx={sx} />
        </Tabs>
      </Box>

      <TabPanel value={value} index={0}>
        <TasksList state="all" />
      </TabPanel>
      <TabPanel value={value} index={1}>
        <TasksList state="done" />
      </TabPanel>
      <TabPanel value={value} index={2}>
        <TasksList state="undone" />
      </TabPanel>

      <Footer />
    </Container>
  );
}

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}
