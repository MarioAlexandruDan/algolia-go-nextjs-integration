package handlers

import (
	"net/http"

	"github.com/MarioAlexandruDan/algolia-go-nextjs-integration/models"
	"github.com/MarioAlexandruDan/algolia-go-nextjs-integration/services"
	"github.com/gin-gonic/gin"
)

type SearchHandler struct {
	algoliaService *services.AlgoliaService
}

func NewSearchHandler() *SearchHandler {
	return &SearchHandler{
		algoliaService: services.GetAlgoliaService(),
	}
}

// GET /api/v1/search/products - Search products
func (h *SearchHandler) SearchProducts(c *gin.Context) {
	var req models.SearchRequest

	// Set defaults
	req.Page = 0
	req.HitsPerPage = 20

	if err := c.ShouldBindQuery(&req); err != nil {
		c.JSON(http.StatusBadRequest, models.ErrorResponse{
			Success: false,
			Error:   "Invalid query parameters",
		})
		return
	}

	results, err := h.algoliaService.SearchProducts(req.Query, req.Filters, req.Page, req.HitsPerPage)
	if err != nil {
		c.JSON(http.StatusInternalServerError, models.ErrorResponse{
			Success: false,
			Error:   "Search failed",
		})
		return
	}

	c.JSON(http.StatusOK, models.APIResponse{
		Success: true,
		Data:    results,
	})
}

// GET /api/v1/search/movies - Search movies
func (h *SearchHandler) SearchMovies(c *gin.Context) {
	var req models.SearchRequest

	// Set defaults
	req.Page = 0
	req.HitsPerPage = 20

	if err := c.ShouldBindQuery(&req); err != nil {
		c.JSON(http.StatusBadRequest, models.ErrorResponse{
			Success: false,
			Error:   "Invalid query parameters",
		})
		return
	}

	results, err := h.algoliaService.SearchMovies(req.Query, req.Filters, req.Page, req.HitsPerPage)
	if err != nil {
		c.JSON(http.StatusInternalServerError, models.ErrorResponse{
			Success: false,
			Error:   "Search failed",
		})
		return
	}

	c.JSON(http.StatusOK, models.APIResponse{
		Success: true,
		Data:    results,
	})
}
