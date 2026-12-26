export const GENRES = ["Action", "Sci-Fi", "Horror", "Comedy", "Drama", "Classic"] as const;
export type Genre = (typeof GENRES)[number];

export interface Movie {
  id: string;        // URL slug, must be unique
  videoId: string;   // YouTube ID, or "" until you add one
  title: string;
  year: number;
  duration: string;
  genres: Genre[];
  rating: string;
  synopsis: string;
}

export const movies: Movie[] = [
  { id: "night-of-the-living-dead", videoId: "6pLzzqFhagk", title: "Night of the Living Dead", year: 1968, duration: "1h 36m", genres: ["Horror", "Classic"], rating: "Not rated", synopsis: "Strangers barricade themselves in a farmhouse as the recently dead rise and close in." },
  { id: "nosferatu", videoId: "", title: "Nosferatu", year: 1922, duration: "1h 34m", genres: ["Horror", "Classic"], rating: "Silent", synopsis: "A young estate agent visits Count Orlok, whose hunger soon follows him home." },
  { id: "his-girl-friday", videoId: "", title: "His Girl Friday", year: 1940, duration: "1h 32m", genres: ["Comedy", "Classic"], rating: "Approved", synopsis: "A newspaper editor schemes to keep his star reporter, and ex-wife, from remarrying." },
  { id: "charade", videoId: "", title: "Charade", year: 1963, duration: "1h 53m", genres: ["Drama", "Classic"], rating: "Approved", synopsis: "A widow in Paris is pursued by men hunting the fortune her husband stole." },
  { id: "the-general", videoId: "", title: "The General", year: 1926, duration: "1h 18m", genres: ["Action", "Comedy", "Classic"], rating: "Silent", synopsis: "An engineer chases his stolen locomotive across enemy lines during the American Civil War." },
  { id: "tears-of-steel", videoId: "R6MlUcmOul8", title: "Tears of Steel", year: 2012, duration: "12m", genres: ["Sci-Fi"], rating: "Short film", synopsis: "In a future Amsterdam, a team replays a painful memory to stop a robot uprising." },
  { id: "sintel", videoId: "eRsGyueVLvQ", title: "Sintel", year: 2010, duration: "15m", genres: ["Action", "Drama"], rating: "Short film", synopsis: "A lone young woman searches for the baby dragon she once nursed back to health." },
  { id: "carnival-of-souls", videoId: "PASTE_ID_HERE", title: "Carnival of Souls",  year: 1962, duration: "1h 18m", genres: ["Horror", "Classic"],  rating: "Not rated", synopsis: "A church organist is haunted after a car crash." },
  { id: "big-buck-bunny", videoId: "aqz-KE-bpKQ", title: "Big Buck Bunny", year: 2008, duration: "10m", genres: ["Comedy"], rating: "Short film", synopsis: "A gentle giant rabbit turns the tables on three bullying rodents." },
];

export const SPOTLIGHT_ID = "night-of-the-living-dead";
