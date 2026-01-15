package routes

import (
	"net/http"

	"github.com/MarioAlexandruDan/algolia-go-nextjs-integration/handlers"
	"github.com/MarioAlexandruDan/algolia-go-nextjs-integration/middleware"
	"github.com/gin-gonic/gin"
)

func SetupRoutes(router *gin.Engine) {
	// Apply CORS middleware
	router.Use(middleware.CORSMiddleware())

	// Health check
	router.GET("/health", func(c *gin.Context) {
		c.JSON(http.StatusOK, gin.H{
			"status":  "healthy",
			"message": "Server is running",
		})
	})

	// API v1 routes
	v1 := router.Group("/api/v1")
	{
		// Product routes
		productHandler := handlers.NewProductHandler()
		products := v1.Group("/products")
		{
			products.GET("", productHandler.ListProducts)
			products.GET("/:id", productHandler.GetProduct)
			products.POST("", productHandler.CreateProduct)
			products.POST("/batch", productHandler.CreateProductsBatch)
		}

		// Movie routes
		movieHandler := handlers.NewMovieHandler()
		movies := v1.Group("/movies")
		{
			movies.GET("", movieHandler.ListMovies)
			movies.GET("/:id", movieHandler.GetMovie)
		}

		// Search routes
		searchHandler := handlers.NewSearchHandler()
		search := v1.Group("/search")
		{
			search.GET("/products", searchHandler.SearchProducts)
			search.GET("/movies", searchHandler.SearchMovies)
		}

		// Categories
		v1.GET("/categories", productHandler.GetCategories)
	}
}
