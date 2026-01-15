package config

import (
	"log"
	"os"

	"github.com/joho/godotenv"
)

type Config struct {
	Port                 string
	AlgoliaAppID         string
	AlgoliaAPIKey        string
	AlgoliaProductsIndex string
	AlgoliaMoviesIndex   string
	FrontendURL          string
}

var AppConfig *Config

func LoadConfig() {
	// Load .env file
	err := godotenv.Load()
	if err != nil {
		log.Println("No .env file found, using environment variables")
	}

	AppConfig = &Config{
		Port:                 getEnv("PORT", "8080"),
		AlgoliaAppID:         getEnv("ALGOLIA_APP_ID", ""),
		AlgoliaAPIKey:        getEnv("ALGOLIA_API_KEY", ""),
		AlgoliaProductsIndex: getEnv("ALGOLIA_PRODUCTS_INDEX", "shop_products"),
		AlgoliaMoviesIndex:   getEnv("ALGOLIA_MOVIES_INDEX", "algolia_movie_sample_dataset"),
		FrontendURL:          getEnv("FRONTEND_URL", "http://localhost:3000"),
	}

	// Validate required config
	if AppConfig.AlgoliaAppID == "" || AppConfig.AlgoliaAPIKey == "" {
		log.Fatal("Algolia credentials are required")
	}
}

func getEnv(key, defaultValue string) string {
	value := os.Getenv(key)
	if value == "" {
		return defaultValue
	}
	return value
}
