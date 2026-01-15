package handlers

import (
	"math"
	"net/http"

	"github.com/MarioAlexandruDan/algolia-go-nextjs-integration/models"
	"github.com/MarioAlexandruDan/algolia-go-nextjs-integration/services"
	"github.com/gin-gonic/gin"
)

type MovieHandler struct {
	algoliaService *services.AlgoliaService
}

func NewMovieHandler() *MovieHandler {
	return &MovieHandler{
		algoliaService: services.GetAlgoliaService(),
	}
}

// GET /api/v1/movies - List all movies with pagination
func (h *MovieHandler) ListMovies(c *gin.Context) {
	var filter models.MovieFilter

	// Set defaults
	filter.Page = 1
	filter.Limit = 20

	if err := c.ShouldBindQuery(&filter); err != nil {
		c.JSON(http.StatusBadRequest, models.ErrorResponse{
			Success: false,
			Error:   "Invalid query parameters",
		})
		return
	}

	// Calculate page for Algolia (0-indexed)
	algoliaPage := filter.Page - 1
	if algoliaPage < 0 {
		algoliaPage = 0
	}

	// Search with empty query to browse all
	results, err := h.algoliaService.BrowseMovies(algoliaPage, filter.Limit, "")
	if err != nil {
		c.JSON(http.StatusInternalServerError, models.ErrorResponse{
			Success: false,
			Error:   "Failed to fetch movies",
		})
		return
	}

	totalPages := int(math.Ceil(float64(results.NbHits) / float64(filter.Limit)))

	c.JSON(http.StatusOK, models.APIResponse{
		Success: true,
		Data:    results.Hits,
		Pagination: &models.Pagination{
			Page:       filter.Page,
			Limit:      filter.Limit,
			Total:      results.NbHits,
			TotalPages: totalPages,
		},
	})
}

// GET /api/v1/movies/:id - Get movie by ID
func (h *MovieHandler) GetMovie(c *gin.Context) {
	objectID := c.Param("id")

	movie, err := h.algoliaService.GetMovie(objectID)
	if err != nil {
		c.JSON(http.StatusNotFound, models.ErrorResponse{
			Success: false,
			Error:   "Movie not found",
		})
		return
	}

	c.JSON(http.StatusOK, models.APIResponse{
		Success: true,
		Data:    movie,
	})
}
