package models

type Product struct {
	ObjectID    string   `json:"objectID"`
	Name        string   `json:"name" binding:"required"`
	Description string   `json:"description"`
	Price       float64  `json:"price" binding:"required,gt=0"`
	Category    string   `json:"category" binding:"required"`
	Brand       string   `json:"brand"`
	ImageURL    string   `json:"imageUrl"`
	Images      []string `json:"images"`
	Rating      float64  `json:"rating"`
	ReviewCount int      `json:"reviewCount"`
	InStock     bool     `json:"inStock"`
	Tags        []string `json:"tags"`
	CreatedAt   int64    `json:"createdAt"`
}

type ProductFilter struct {
	Category string  `form:"category"`
	MinPrice float64 `form:"minPrice"`
	MaxPrice float64 `form:"maxPrice"`
	InStock  *bool   `form:"inStock"`
	Page     int     `form:"page" binding:"min=1"`
	Limit    int     `form:"limit" binding:"min=1,max=100"`
}

type SearchRequest struct {
	Query       string `form:"q"`
	Filters     string `form:"filters"`
	Page        int    `form:"page" binding:"min=0"`
	HitsPerPage int    `form:"hitsPerPage" binding:"min=1,max=100"`
}
