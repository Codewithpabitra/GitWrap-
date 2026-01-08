import React, { useState } from "react";
import axios from "axios";

const Form = () => {
  const [username, setUsername] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getSummary = async (e) => {
    e.preventDefault();
    if (!username.trim()) {
      setError("Please enter a Github username");
      return;
    }

    setError("");
    setData(null);
    setLoading(true);
    try {
      const userRes = await axios.get(
        `https://api.github.com/users/${username}`
      );
      const reposRes = await axios.get(
        `https://api.github.com/users/${username}/repos?per_page=100`
      );
      const languages = {};
      reposRes.data.forEach((repo) => {
        if (repo.language) {
          languages[repo.language] = (languages[repo.language] || 0) + 1;
        }
      });

      const favoriteLanguage =
        Object.keys(languages).length > 0
          ? Object.keys(languages).reduce((a, b) =>
              languages[a] > languages[b] ? a : b
            )
          : "N/A";

      setData({
        avatar: userRes.data.avatar_url,
        name: userRes.data.name,
        publicRepos: userRes.data.public_repos,
        favoriteLanguage,
        languagesUsed: Object.keys(languages).length,
      });

    } catch (error) {
      if (error.response?.status === 404) {
        setError("Github user not found");
      } else {
        setError("API limit reached or network error, try again later");
      }
    } finally {
      setLoading(false);
      setUsername("")
    }
  };
  return (
    <div className="flex flex-col gap-3">
    <div className="flex flex-col gap-3 w-80 border border-green-500 p-5 ">
      <div className="flex flex-col gap-0 ">
        <h2 className="special-font font-semibold text-3xl text-green-500 text-shadow-green-500 ">
          GitWrap...
        </h2>
        <p className="text-xl">Get your github wrap up</p>
      </div>
      <form onSubmit={getSummary} className="flex flex-col gap-1 items-start">
        <input
          onChange={(e) => setUsername(e.target.value)}
          type="text"
          className=" px-3 py-1 w-full bg-zinc-800 text-green-500 placeholder:text-green-500 text-sm border border-green-500 outline-none "
          placeholder="your github username e.g., johnDoe"
          value={username}
          required
        />
        <button
          type="submit"
          className={`text-center bg-green-900 px-3 py-1 w-full border border-green-500 font-semibold special-font text-xl text-green-500 ${loading ? "cursor-not-allowed" : "cursor-pointer"} `}
          disabled={loading}
        >
          Get Summary
        </button>
      </form>
    {loading && <p className="text-green-500 special-font ">Fetching GitHub data...</p>}
    </div>

    {/* if any error present  */}
    {error && <p className="text-red-500 text-center">{error}</p>}
    {/* result div  */}
   {data && !loading && (
        <div className="bg-green-900 p-3 border border-green-500">
          <img src={data.avatar} width="100" alt="avatar" />
          <p>Name: <span className="text-green-500 special-font font-semibold">{data.name}</span></p>
          <p>Public Repos: <span className="text-green-500 special-font font-semibold">{data.publicRepos}</span></p>
          <p>Favorite Language: <span className="text-green-500 special-font font-semibold">{data.favoriteLanguage}</span></p>
          <p>Languages Used: <span className="text-green-500 special-font font-semibold">{data.languagesUsed}</span></p>
        </div>
      )}
    </div>
  );
};

export default Form;
