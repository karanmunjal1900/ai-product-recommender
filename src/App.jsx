import { useState } from "react";
import products from "./products";

function App() {
  const [query, setQuery] = useState("");
  const [recommended, setRecommended] = useState([]);

const getRecommendations = async () => {
  try {
    const response = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: "gpt-3.5-turbo",
          messages: [
            {
              role: "user",
              content: `
Products:
${JSON.stringify(products)}

User preference:
${query}

Return only matching product names.
`,
            },
          ],
        }),
      }
    );

    const data = await response.json();

    console.log("FULL RESPONSE:", data);

    // CHECK IF API RETURNED ERROR
    if (!data.choices) {
      alert("OpenAI API Error");
      console.log(data);
      return;
    }

    const aiText = data.choices[0].message.content;

    console.log("AI RESPONSE:", aiText);

    const filtered = products.filter((product) =>
      aiText.includes(product.name)
    );

    setRecommended(filtered);
  } catch (error) {
    console.error("ERROR:", error);
  }
};

  return (
    <div style={{ padding: "30px" }}>
      <h1>AI Product Recommendation System</h1>

      <input
        type="text"
        placeholder="Enter your preference"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{
          padding: "10px",
          width: "300px",
          marginRight: "10px",
        }}
      />

      <button onClick={getRecommendations}>
        Recommend
      </button>

      <div style={{ marginTop: "20px" }}>
        {recommended.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid gray",
              padding: "10px",
              marginBottom: "10px",
            }}
          >
            <h2>{product.name}</h2>
            <p>Category: {product.category}</p>
            <p>Price: ${product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;