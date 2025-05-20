import React, { useState, useEffect } from "react";
import HTMLFlipBook from "react-pageflip";

function Book() {
  const pokemonData = [
    {
      image:
        "http://online.fliphtml5.com/npmqja/hpwb/files/large/41f613682a3fc1e0f6e48407861ee1dd.webp?1742903274&1742903274",
    },
    {
      image:
        "https://online.fliphtml5.com/npmqja/hpwb/files/large/32ea63061b69ce77b9503ddcb4874c1c.webp?1742903274&1742903274",
    },

    {
      image:
        "https://online.fliphtml5.com/npmqja/hpwb/files/large/912942dc1c142cee39d51ff9db320194.webp?1742903274&1742903274",
    },
    {
      image:
        "https://online.fliphtml5.com/npmqja/hpwb/files/large/115f94d0a7d9b39f70e457995ca86187.webp?1742903274&1742903274",
    },
    {
      image:
        "https://online.fliphtml5.com/npmqja/hpwb/files/large/6ce94ee80fdb4379236a53422f33c348.webp?1742903274&1742903274",
    },
    {
      image:
        "https://online.fliphtml5.com/npmqja/hpwb/files/large/18603ccc2eb2f7d32943c4d2ed984ebe.webp?1742903274&1742903274",
    },
    {
      image:
        "https://online.fliphtml5.com/npmqja/hpwb/files/large/258ad53076b0d5815b0d7d48f4ed1fe0.webp?1742903274&1742903274",
    },
  ];
  return (
    <HTMLFlipBook
      width={370}
      height={500}
      maxShadowOpacity={0.5}
      drawShadow={true}
      showCover={true}
      size="fixed"
    >
      <img
        src="https://online.fliphtml5.com/npmqja/hpwb/files/large/8feaf4f3b37ecfe48cbfe90fb8dcbf84.webp?1742903274&1742903274"
        alt="Pokémon Logo"
        className="pokemon-logo"
      />

      {pokemonData.map((pokemon) => (
        <img src={pokemon.image} alt={pokemon.name} />
      ))}
    </HTMLFlipBook>
  );
}

export default Book;
