import { useState } from "react";
import { episodeList } from "./data";
export default function App() {
  const [all_episodes] = useState(episodeList);
  const [episode_selected, set_episode_selected] = useState();
  function EpisodeDetails() {
    if (!episode_selected) {
      return (
        <section className="details">
          <h2>Episode Details</h2>
          <p>Select an Episode to see the details.</p>
        </section>
      );
    }
    return (
      <section className="details">
        <h2>Episode {episode_selected.id}</h2>
        <h3>{episode_selected.title}</h3>
        <p>{episode_selected.description}</p>
        <button>Watch Now</button>
      </section>
    );
  }
  function Roster() {
    return (
      <section className="roster">
        <h2>Episodes</h2>
        <ul className="roster">
          {all_episodes.map((episode) => (
            <li
              key={episode.id}
              onClick={() => set_episode_selected(episode)}
            >
              {episode.title}
            </li>
          ))}
        </ul>
      </section>
    );
  }
  return (
    <>
      <header>
        <h1>Dark Echoes</h1>
      </header>
      <main>
        <Roster />
        <EpisodeDetails />
      </main>
    </>
  );
}
