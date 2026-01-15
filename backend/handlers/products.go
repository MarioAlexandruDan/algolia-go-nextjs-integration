package handlers

import (
	"fmt"
	"math"
	"net/http"

	"github.com/MarioAlexandruDan/algolia-go-nextjs-integration/models"
	"github.com/MarioAlexandruDan/algolia-go-nextjs-integration/services"
	"github.com/gin-gonic/gin"
)

type ProductHandler struct {
	algoliaService *services.AlgoliaService
}

func NewProductHandler() *ProductHandler {
	return &ProductHandler{
		algoliaService: services.GetAlgoliaService(),
	}
}

// GET /api/v1/products - List all products with pagination and filters
func (h *ProductHandler) ListProducts(c *gin.Context) {
	var filter models.ProductFilter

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

	// Build filters for Algolia
	algoliaFilters := ""
	if filter.Category != "" {
		algoliaFilters += fmt.Sprintf("category:'%s'", filter.Category)
	}
	if filter.MinPrice > 0 || filter.MaxPrice > 0 {
		if algoliaFilters != "" {
			algoliaFilters += " AND "
		}
		if filter.MinPrice > 0 && filter.MaxPrice > 0 {
			algoliaFilters += fmt.Sprintf("price:%f TO %f", filter.MinPrice, filter.MaxPrice)
		} else if filter.MinPrice > 0 {
			algoliaFilters += fmt.Sprintf("price>=%f", filter.MinPrice)
		} else if filter.MaxPrice > 0 {
			algoliaFilters += fmt.Sprintf("price<=%f", filter.MaxPrice)
		}
	}
	if filter.InStock != nil && *filter.InStock {
		if algoliaFilters != "" {
			algoliaFilters += " AND "
		}
		algoliaFilters += "inStock:true"
	}

	// Calculate page for Algolia (0-indexed)
	algoliaPage := filter.Page - 1
	if algoliaPage < 0 {
		algoliaPage = 0
	}

	// Search with empty query to browse all
	results, err := h.algoliaService.BrowseProducts(algoliaPage, filter.Limit, algoliaFilters)
	if err != nil {
		c.JSON(http.StatusInternalServerError, models.ErrorResponse{
			Success: false,
			Error:   "Failed to fetch products",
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

// GET /api/v1/products/:id - Get product by ID
func (h *ProductHandler) GetProduct(c *gin.Context) {
	objectID := c.Param("id")

	product, err := h.algoliaService.GetProduct(objectID)
	if err != nil {
		c.JSON(http.StatusNotFound, models.ErrorResponse{
			Success: false,
			Error:   "Product not found",
		})
		return
	}

	c.JSON(http.StatusOK, models.APIResponse{
		Success: true,
		Data:    product,
	})
}

// POST /api/v1/products - Create product (for seeding/admin)
func (h *ProductHandler) CreateProduct(c *gin.Context) {
	var product models.Product

	if err := c.ShouldBindJSON(&product); err != nil {
		c.JSON(http.StatusBadRequest, models.ErrorResponse{
			Success: false,
			Error:   err.Error(),
		})
		return
	}

	if err := h.algoliaService.SaveProduct(product); err != nil {
		c.JSON(http.StatusInternalServerError, models.ErrorResponse{
			Success: false,
			Error:   "Failed to create product",
		})
		return
	}

	c.JSON(http.StatusCreated, models.APIResponse{
		Success: true,
		Data:    product,
		Message: "Product created successfully",
	})
}

// POST /api/v1/products/batch - Create multiple products (for seeding)
func (h *ProductHandler) CreateProductsBatch(c *gin.Context) {
	var products []models.Product

	if err := c.ShouldBindJSON(&products); err != nil {
		c.JSON(http.StatusBadRequest, models.ErrorResponse{
			Success: false,
			Error:   err.Error(),
		})
		return
	}

	if err := h.algoliaService.SaveProducts(products); err != nil {
		c.JSON(http.StatusInternalServerError, models.ErrorResponse{
			Success: false,
			Error:   "Failed to create products",
		})
		return
	}

	c.JSON(http.StatusCreated, models.APIResponse{
		Success: true,
		Data:    map[string]int{"count": len(products)},
		Message: fmt.Sprintf("%d products created successfully", len(products)),
	})
}

// GET /api/v1/categories - Get all product categories
func (h *ProductHandler) GetCategories(c *gin.Context) {
	// For simplicity, return static categories
	// In production, you might want to fetch these from Algolia facets
	categories := []string{
		"Electronics",
		"Clothing",
		"Books",
		"Home & Garden",
		"Sports",
	}

	c.JSON(http.StatusOK, models.APIResponse{
		Success: true,
		Data:    categories,
	})
}
