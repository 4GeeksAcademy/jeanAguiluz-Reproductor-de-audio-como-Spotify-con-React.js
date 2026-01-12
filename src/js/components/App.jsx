import React, { useRef, useState, useEffect } from "react";
import "../../styles/index.css"

const HOST = "https://assets.breatheco.de/apis/sound/";

const songs = [
	{ id: 1, name: "Mario Castle", url: "files/mario/songs/castle.mp3" },
	{ id: 2, name: "Mario Star", url: "files/mario/songs/hurry-starman.mp3" },
	{ id: 3, name: "Mario Overworld", url: "files/mario/songs/overworld.mp3" },
	{ id: 4, name: "Mario Stage 1", url: "files/mario/songs/stage1.mp3" },
	{ id: 5, name: "Mario Stage 2", url: "files/mario/songs/stage2.mp3" },
	{ id: 6, name: "Mario Underworld", url: "files/mario/songs/underworld.mp3" }
];

export default function App() {
	const audioRef = useRef(null);

	const [current, setCurrent] = useState(0);
	const [isPlaying, setIsPlaying] = useState(false);
	const [showList, setShowList] = useState(true);

	const playSong = (index) => {
		setCurrent(index);
		audioRef.current.src = HOST + songs[index].url;
		audioRef.current.play();
		setIsPlaying(true);
	};

	const togglePlay = () => {
		if (isPlaying) {
			audioRef.current.pause();
			setIsPlaying(false);
		} else {
			audioRef.current.src = HOST + songs[current].url;
			audioRef.current.play();
			setIsPlaying(true);
		}
	};

	const prevSong = () => {
		const index = current === 0 ? songs.length - 1 : current - 1;
		playSong(index);
	};

	const nextSong = () => {
		const index = current === songs.length - 1 ? 0 : current + 1;
		playSong(index);
	};

	return (
		<div className="player">
			<div className="player-header">
				<span className="current-title">{songs[current].name}</span>
				<button
					className="toggle-list"
					onClick={() => setShowList(!showList)}
				>
					{showList ? "▾" : "▴"}
				</button>
			</div>

			{showList && (
				<ul className="playlist">
					{songs.map((song, index) => (
						<li
							key={song.id}
							className={`track ${index === current ? "active" : ""}`}
							onClick={() => playSong(index)}
						>
							<span className="track-number">{index + 1}</span>
							<span className="track-title">{song.name}</span>
						</li>
					))}
				</ul>
			)}

			<div className="controls">
				<button className="nav-btn" onClick={prevSong}>‹</button>

				<button
					className={isPlaying ? "pause-btn" : "play-btn"}
					onClick={togglePlay}
				>
					{isPlaying ? "❚❚" : "▶"}
				</button>

				<button className="nav-btn" onClick={nextSong}>›</button>
			</div>

			{/* ÚNICA etiqueta audio */}
			<audio ref={audioRef} />
		</div>
	);
}