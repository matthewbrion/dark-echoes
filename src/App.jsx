import { useState } from "react";
import { episodeList } from "./data";

export default function App() {
  const [episodes] = useState(episodeList)
  const [selectedEpisode, setSelectedEpisode] = useState();
  return (
  <div className="app-layout">
  <EpisodeList episodes={episodes} onSelect={setSelectedEpisode}/>
  <EpisodeDetails episode={selectedEpisode}/>
  </div>
)}

function EpisodeList({episodes, onSelect}) {
  return (
    <section className="episode-list">
      <ul>
        {episodes.map((episode) => (
          <li key={episode.id} onClick={() => onSelect(episode)}>
            {episode.title}
          </li>
        ))}
      </ul>
    </section>
  )
}

function EpisodeDetails({episode}) {
  if (!episode) {
    return (
      <section className="details">
        <h2>Select an episode to learn more</h2>
      </section>
    )
  }
  return (
    <section className="details">
      <h2>
        Episode {episode.id}
      </h2>
      <h3>
        {episode.title}
      </h3>
      <p>
        {episode.description}
      </p>
    </section>
  )
}
