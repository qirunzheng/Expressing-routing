import fetch from "node-fetch";

export const hello = (req, res) => {
  res.send("Hello World!");
};

export const API = async (req, res) => {
  const url = "https://www.usemodernfullstack.dev/api/v1/users";
  let data;

  try {
    const response = await fetch(url);
    data = await response.json();
  } catch (error) {
    res.send("Error fetching data");
    return;
  }

  const result = data
  .map(user => `ID: ${user.id}, Name: ${user.username}`)
  .join("<br>");

  res.send(result);
};

