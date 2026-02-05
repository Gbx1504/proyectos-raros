const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

app.get("/feliz-cumple", (req, res) => {
  const response = {
    message: "🎉 Feliz cumpleaños 🎂 Que tengas un día increíble 🎉",
    image: {
      title: "Imagen sorpresa 🎁",
      url: "https://pbs.twimg.com/media/Fg03cFDXoAEVJDN.jpg"
    }
  };

  res.setHeader("Content-Type", "application/json");
  res.send(JSON.stringify(response, null, 2));
});

app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));
