package services

import (
	"encoding/json"
	"log"

	"github.com/MarioAlexandruDan/algolia-go-nextjs-integration/config"
	"github.com/MarioAlexandruDan/algolia-go-nextjs-integration/models"
	"github.com/algolia/algoliasearch-client-go/v4/algolia/search"
)

type AlgoliaService struct {
	client        *search.APIClient
	productsIndex string
	moviesIndex   string
}

var algoliaService *AlgoliaService

func InitAlgoliaService() error {
	client, err := search.NewClient(
		config.AppConfig.AlgoliaAppID,
		config.AppConfig.AlgoliaAPIKey,
	)
	if err != nil {
		return err
	}

	algoliaService = &AlgoliaService{
		client:        client,
		productsIndex: config.AppConfig.AlgoliaProductsIndex,
		moviesIndex:   config.AppConfig.AlgoliaMoviesIndex,
	}

	log.Println("Algolia service initialized successfully")
	return nil
}

func GetAlgoliaService() *AlgoliaService {
	return algoliaService
}

// Product operations
func (s *AlgoliaService) SaveProduct(product models.Product) error {
	// Convert product to map[string]any
	productBytes, err := json.Marshal(product)
	if err != nil {
		return err
	}
	var productMap map[string]any
	if err := json.Unmarshal(productBytes, &productMap); err != nil {
		return err
	}

	_, err = s.client.SaveObject(
		s.client.NewApiSaveObjectRequest(s.productsIndex, productMap),
	)
	return err
}

func (s *AlgoliaService) SaveProducts(products []models.Product) error {
	// Save each product individually
	for _, product := range products {
		if err := s.SaveProduct(product); err != nil {
			return err
		}
	}
	return nil
}

func (s *AlgoliaService) GetProduct(objectID string) (*models.Product, error) {
	result, err := s.client.GetObject(
		s.client.NewApiGetObjectRequest(s.productsIndex, objectID),
	)
	if err != nil {
		return nil, err
	}

	// Convert result to Product struct
	resultBytes, _ := json.Marshal(result)
	var product models.Product
	if err := json.Unmarshal(resultBytes, &product); err != nil {
		return nil, err
	}

	return &product, nil
}

func (s *AlgoliaService) SearchProducts(query string, filters string, page int, hitsPerPage int) (*models.SearchResponse, error) {
	searchQuery := search.NewEmptySearchForHits().
		SetIndexName(s.productsIndex).
		SetQuery(query)

	// Add filters if provided
	if filters != "" {
		searchQuery = searchQuery.SetFilters(filters)
	}

	// Request facets
	facetAttributes := []string{"category", "brand", "inStock"}
	searchQuery = searchQuery.SetFacets(facetAttributes)

	// Add pagination
	page32 := int32(page)
	hitsPerPage32 := int32(hitsPerPage)
	searchQuery = searchQuery.SetPage(page32).SetHitsPerPage(hitsPerPage32)

	searchResp, err := s.client.Search(
		s.client.NewApiSearchRequest(
			search.NewEmptySearchMethodParams().SetRequests(
				[]search.SearchQuery{
					*search.SearchForHitsAsSearchQuery(searchQuery),
				},
			),
		),
	)
	if err != nil {
		return nil, err
	}

	// Extract first result
	if len(searchResp.Results) == 0 {
		return &models.SearchResponse{Hits: []map[string]any{}, NbHits: 0, Page: 0, NbPages: 0, HitsPerPage: hitsPerPage}, nil
	}

	result := searchResp.Results[0].SearchResponse

	// Convert response - marshal and unmarshal to get map[string]any
	hits := make([]map[string]any, 0)
	for _, hit := range result.Hits {
		// Convert Hit to map[string]any via JSON
		hitBytes, _ := json.Marshal(hit)
		var hitMap map[string]any
		json.Unmarshal(hitBytes, &hitMap)
		hits = append(hits, hitMap)
	}

	nbHits := 0
	if result.NbHits != nil {
		nbHits = int(*result.NbHits)
	}

	pageInt := 0
	if result.Page != nil {
		pageInt = int(*result.Page)
	}

	nbPages := 0
	if result.NbPages != nil {
		nbPages = int(*result.NbPages)
	}

	hitsPerPageInt := hitsPerPage
	if result.HitsPerPage != nil {
		hitsPerPageInt = int(*result.HitsPerPage)
	}

	// Extract facets
	facets := make(map[string]map[string]int)
	if result.Facets != nil {
		facetsBytes, _ := json.Marshal(result.Facets)
		json.Unmarshal(facetsBytes, &facets)
	}

	response := &models.SearchResponse{
		Hits:        hits,
		NbHits:      nbHits,
		Page:        pageInt,
		NbPages:     nbPages,
		HitsPerPage: hitsPerPageInt,
		Facets:      facets,
	}

	return response, nil
}

// Movie operations
func (s *AlgoliaService) GetMovie(objectID string) (*models.Movie, error) {
	result, err := s.client.GetObject(
		s.client.NewApiGetObjectRequest(s.moviesIndex, objectID),
	)
	if err != nil {
		return nil, err
	}

	// Convert result to Movie struct
	resultBytes, _ := json.Marshal(result)
	var movie models.Movie
	if err := json.Unmarshal(resultBytes, &movie); err != nil {
		return nil, err
	}

	return &movie, nil
}

func (s *AlgoliaService) SearchMovies(query string, filters string, page int, hitsPerPage int) (*models.SearchResponse, error) {
	searchQuery := search.NewEmptySearchForHits().
		SetIndexName(s.moviesIndex).
		SetQuery(query)

	// Add filters if provided
	if filters != "" {
		searchQuery = searchQuery.SetFilters(filters)
	}

	// Request facets for movies (genre, year, etc.)
	facetAttributes := []string{"genre", "year"}
	searchQuery = searchQuery.SetFacets(facetAttributes)

	// Add pagination
	page32 := int32(page)
	hitsPerPage32 := int32(hitsPerPage)
	searchQuery = searchQuery.SetPage(page32).SetHitsPerPage(hitsPerPage32)

	searchResp, err := s.client.Search(
		s.client.NewApiSearchRequest(
			search.NewEmptySearchMethodParams().SetRequests(
				[]search.SearchQuery{
					*search.SearchForHitsAsSearchQuery(searchQuery),
				},
			),
		),
	)
	if err != nil {
		return nil, err
	}

	// Extract first result
	if len(searchResp.Results) == 0 {
		return &models.SearchResponse{Hits: []map[string]any{}, NbHits: 0, Page: 0, NbPages: 0, HitsPerPage: hitsPerPage}, nil
	}

	result := searchResp.Results[0].SearchResponse

	// Convert response - marshal and unmarshal to get map[string]any
	hits := make([]map[string]any, 0)
	for _, hit := range result.Hits {
		// Convert Hit to map[string]any via JSON
		hitBytes, _ := json.Marshal(hit)
		var hitMap map[string]any
		json.Unmarshal(hitBytes, &hitMap)
		hits = append(hits, hitMap)
	}

	nbHits := 0
	if result.NbHits != nil {
		nbHits = int(*result.NbHits)
	}

	pageInt := 0
	if result.Page != nil {
		pageInt = int(*result.Page)
	}

	nbPages := 0
	if result.NbPages != nil {
		nbPages = int(*result.NbPages)
	}

	hitsPerPageInt := hitsPerPage
	if result.HitsPerPage != nil {
		hitsPerPageInt = int(*result.HitsPerPage)
	}

	// Extract facets
	facets := make(map[string]map[string]int)
	if result.Facets != nil {
		facetsBytes, _ := json.Marshal(result.Facets)
		json.Unmarshal(facetsBytes, &facets)
	}

	response := &models.SearchResponse{
		Hits:        hits,
		NbHits:      nbHits,
		Page:        pageInt,
		NbPages:     nbPages,
		HitsPerPage: hitsPerPageInt,
		Facets:      facets,
	}

	return response, nil
}

// Browse all products (for list endpoint)
func (s *AlgoliaService) BrowseProducts(page int, hitsPerPage int, filters string) (*models.SearchResponse, error) {
	return s.SearchProducts("", filters, page, hitsPerPage)
}

// Browse all movies (for list endpoint)
func (s *AlgoliaService) BrowseMovies(page int, hitsPerPage int, filters string) (*models.SearchResponse, error) {
	return s.SearchMovies("", filters, page, hitsPerPage)
}
