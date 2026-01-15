package models

type Movie struct {
	ObjectID  string   `json:"objectID"`
	Title     string   `json:"title"`
	Year      int      `json:"year"`
	Genre     []string `json:"genre"`
	Director  string   `json:"director"`
	Actors    []string `json:"actors"`
	Plot      string   `json:"plot"`
	PosterURL string   `json:"posterUrl"`
	Rating    float64  `json:"rating"`
	Runtime   int      `json:"runtime"`
	ImdbID    string   `json:"imdbId"`
}

type MovieFilter struct {
	Genre string `form:"genre"`
	Year  int    `form:"year"`
	Page  int    `form:"page" binding:"min=1"`
	Limit int    `form:"limit" binding:"min=1,max=100"`
}
