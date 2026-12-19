"use client";

export default function Test() {

  const createUser = async () => {
    const res = await fetch("/api/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: "test@gmail.com",
        password: "1234",
      }),
    });

    const data = await res.json();
    console.log(data);
    alert("Utilisateur créé !");
  };

  return (
    <div>
      <h1>Test création utilisateur</h1>
      <button onClick={createUser}>Créer utilisateur</button>
    </div>
  );
}