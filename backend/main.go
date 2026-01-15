package main

import (
	"log"

	"github.com/MarioAlexandruDan/algolia-go-nextjs-integration/config"
	"github.com/MarioAlexandruDan/algolia-go-nextjs-integration/routes"
	"github.com/MarioAlexandruDan/algolia-go-nextjs-integration/services"
	"github.com/gin-gonic/gin"
)

func main() {
	// Load configuration
	config.LoadConfig()
	log.Println("Configuration loaded successfully")

	// Initialize Algolia service
	if err := services.InitAlgoliaService(); err != nil {
		log.Fatalf("Failed to initialize Algolia service: %v", err)
	}

	// Set Gin mode
	gin.SetMode(gin.ReleaseMode)

	// Create Gin router
	router := gin.Default()

	// Setup routes
	routes.SetupRoutes(router)

	// Start server
	port := config.AppConfig.Port
	log.Printf("Starting server on port %s...", port)
	if err := router.Run(":" + port); err != nil {
		log.Fatalf("Failed to start server: %v", err)
	}
}
