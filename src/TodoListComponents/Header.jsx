import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
export default function Hearder({ title }) {
  return (
    <Container
      style={{ display: "flex", flexDirection: "column", alignItems: "center" }}
    >
      <Typography variant="h1">{title}</Typography>
      <hr style={{ width: "100%" }} />
    </Container>
  );
}
