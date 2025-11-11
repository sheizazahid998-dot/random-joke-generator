import React, { useState } from "react";

const JokeGenerator = () => {
  const [joke, setJoke] = useState("");
  const [loading, setLoading] = useState(false);

  // API se joke fetch karne wala function
  const handleClick = async () => {
    debugger;
    setLoading(true);

    try {
      // ✅ New API — returns 250 jokes
      const response = await fetch(
        "https://official-joke-api.appspot.com/jokes/random/250"
        //API 250 jokes ka array deti hai.
      );
      const data = await response.json();
      // yeh array hota hai
      const randomIndex = Math.floor(Math.random() * data.length);
      // Array me se ek random joke pick
      //Math.random() Ye 0 aur 1 ke beech random decimal number deta hai.Examples: 0.12 0.85 0.004 0.999.
      // data.length = array me kitne items hain. Aapke case me: data.length = 250
      //Ab jab aap multiply karti ho:
      //0.12 * 250 = 30
      //0.85 * 250 = 212.5

      //Math.floor() decimal ko neeche round karta hai.
      //Aapko 0 se 249 ke beech ek random whole number milta hai.
      //Array ka ek random index
      // //Kisi bhi random joke tak pohanchne ka easy tareeqa
      const randomJoke = data[randomIndex];
      //Isi random position (index) se ek joke utha leti hai.
      setJoke(`${randomJoke.setup} — ${randomJoke.punchline}`);
      //randomJoke.setup API se aane wale joke ka pehla hissa hota hai.
      //Joke ka punchline / answer hota hai.
      //`${randomJoke.setup} — ${randomJoke.punchline}`
      //Iska matlab:
      //Pehle setup likho
      //Phir "—" dash lagao (sirf decoration)
      //Phir punchline likho
    } catch (error) {
      setJoke("Failed to fetch the joke. Please try again!");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-200 to-blue-300 px-4">
      {/* Card */}
      <div className="bg-white rounded-2xl shadow-2xl p-10 text-center w-fit max-w-[450px]">
        {/* Emoji */}
        <div className="text-6xl mb-6">😂</div>

        {/* Joke Text */}
        {joke && <p className="text-gray-700 text-lg mb-6">{joke}</p>}

        {/* Button */}
        <button
          className="bg-indigo-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-indigo-700 transition-all shadow-md disabled:opacity-50"
          onClick={handleClick}
          disabled={loading}
        >
          {loading ? "Loading..." : "Get Random Joke"}
          {/* Yeh ek condition check kar rahi hai
          Agar data fetch ho raha hai → "Loading..." show karo
Agar data fetch nahi ho raha → "Get Random Joke" show karo */}
        </button>
      </div>
    </div>
  );
};

export default JokeGenerator;
