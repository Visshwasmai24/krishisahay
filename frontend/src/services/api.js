const BASE_URL = "http://localhost:8080/api";

/* ===============================
   USER APIs
================================= */

export const createUser = async (userData) => {
  const response = await fetch(`${BASE_URL}/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });

  if (!response.ok) {
    throw new Error("Failed to create user");
  }

  return response.json();
};

export const getUsers = async () => {
  const response = await fetch(`${BASE_URL}/users`);

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  return response.json();
};

/* ===============================
   WEATHER API
================================= */

export const getWeather = async (city) => {
  const response = await fetch(
    `${BASE_URL}/weather?city=${city}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch weather data");
  }

  return response.json();
};

/* ===============================
   CROP ADVISOR API
================================= */

export const recommendCrop = async (data) => {
  const response = await fetch(
    `${BASE_URL}/crop/recommend`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch crop recommendation");
  }

  return response.json();
};