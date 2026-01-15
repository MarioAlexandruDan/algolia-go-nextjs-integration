package main

import (
	"log"

	"github.com/MarioAlexandruDan/algolia-go-nextjs-integration/config"
	"github.com/algolia/algoliasearch-client-go/v4/algolia/search"
)

func main() {
	// Load configuration
	config.LoadConfig()
	log.Println("Configuration loaded")

	// Initialize Algolia client
	client, err := search.NewClient(
		config.AppConfig.AlgoliaAppID,
		config.AppConfig.AlgoliaAPIKey,
	)
	if err != nil {
		log.Fatalf("Failed to initialize Algolia client: %v", err)
	}

	indexName := config.AppConfig.AlgoliaProductsIndex

	log.Printf("Configuring index: %s", indexName)

	// Configure index settings
	searchableAttrs := []string{"name", "description", "brand", "category"}
	facetAttrs := []string{"searchable(category)", "searchable(brand)", "searchable(tags)", "inStock"}
	customRanking := []string{"desc(rating)", "desc(reviewCount)"}

	settings := search.NewEmptyIndexSettings().
		SetSearchableAttributes(searchableAttrs).
		SetAttributesForFaceting(facetAttrs).
		SetCustomRanking(customRanking)

	_, err = client.SetSettings(
		client.NewApiSetSettingsRequest(indexName, settings),
	)
	if err != nil {
		log.Fatalf("Failed to configure index settings: %v", err)
	}

	log.Printf("Successfully configured index: %s", indexName)
	log.Println("Faceting enabled for: category, brand, tags, inStock")
	log.Println("Custom ranking: rating (desc), reviewCount (desc)")
}
