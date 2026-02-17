# Zappos Product Category Scraper - Cheerio (Node.js)

This Node.js scraper allows you to efficiently extract comprehensive product listing data from Zappos category pages using Axios and Cheerio. Designed for high performance, it utilizes the ScrapeOps Proxy API to bypass anti-bot protections while capturing detailed product information, pagination details, and filtering metadata.

## Table of Contents

- [What This Scraper Extracts](#what-this-scraper-extracts)
- [Quick Start](#quick-start)
- [Supported URLs](#supported-urls)
- [Configuration](#configuration)
- [Output Schema](#output-schema)
- [Anti-Bot Protection](#anti-bot-protection)
- [How It Works](#how-it-works)
- [Error Handling & Troubleshooting](#error-handling--troubleshooting)
- [Alternative Implementations](#alternative-implementations)

## What This Scraper Extracts

- **appliedFilters (array)**: List of active filters including filter names and values.
- **bannerImage (string)**: URL of the category header banner image.
- **breadcrumbs (null)**: Navigation path leading to the current category.
- **categoryId (null)**: Unique identifier for the category.
- **categoryName (string)**: The display name of the category (e.g., "Men's Running Shoes").
- **categoryUrl (string)**: The canonical URL of the category page.
- **description (string)**: Category-specific marketing or SEO description text.
- **pagination (object)**: Detailed navigation data including current page, total results, and next/prev page URLs.
- **products (array)**: List of product objects containing names, prices, brands, ratings, and image URLs.
- **subcategories (array)**: List of related sub-categories available for further filtering.

## Quick Start

### Prerequisites

- Node.js 14 or higher
- pip package manager (for Python) or npm (for Node.js)

### Installation

1. Install required dependencies:

```bash
npm install cheerio axios
```

2. Get your ScrapeOps API key from [https://scrapeops.io/app/register/ai-scraper](https://scrapeops.io/app/register/ai-scraper)

3. Update the API key in the scraper:

```javascript
const API_KEY = "YOUR-API-KEY";
```

### Running the Scraper

1. Navigate to the scraper directory:

```bash
cd node/cheerio-axios/product_category
```

2. Edit the URLs in `scraper/zappos_scraper_product_category_v1.js`:

```javascript
// In zappos_scraper_product_category_v1.js
const url = "https://www.zappos.com/men-running-shoes/CK_XARC81wEY0O4BwAEC4gIEAQIDGA.zso";
```

3. Run the scraper:

```bash
node zappos_scraper_product_category_v1.js
```

The scraper will generate a timestamped JSONL file (e.g., `Zappos_com_product_category_page_scraper_data_20260114_120000.jsonl`) containing all extracted data.

### Example Output

See `example-data/product_category.json` for a sample of the extracted data structure.

## Supported URLs

The scraper supports the following URL patterns:

- `https://www.zappos.com/[category-slug]`
- `https://www.zappos.com/[gender]-[category]`
- `https://www.zappos.com/men-running-shoes/CK_XARC81wEY0O4BwAEC4gIEAQIDGA.zso?s=isNew%2Fdesc%2FgoLiveDate%2Fdesc%2FrecentSalesStyle%2Fdesc%2F`

Example URL: `https://www.zappos.com/men-running-shoes/CK_XARC81wEY0O4BwAEC4gIEAQIDGA.zso`

## Configuration

### Scraper Parameters

The scraper supports several configuration options. See the scraper code for available parameters.

### ScrapeOps Configuration

The scraper can use ScrapeOps for anti-bot protection and request optimization:

```javascript
// ScrapeOps proxy configuration
const proxyUrl = `https://proxy.scrapeops.io/v1/?api_key=${API_KEY}`;
```

**ScrapeOps Features:**
- Proxy rotation (may help reduce IP blocking)
- Request header optimization (can help reduce detection)
- Rate limiting management
- Note: CAPTCHA challenges may occur depending on site behavior and cannot be guaranteed to be resolved automatically

## Output Schema

The scraper outputs data in JSONL format (one JSON object per line). Each object contains:

| Field | Type | Description |
| :--- | :--- | :--- |
| `appliedFilters` | array | Array of objects containing active filter metadata |
| `bannerImage` | string | URL of the category banner |
| `breadcrumbs` | null | Navigation breadcrumb list (if available) |
| `categoryId` | null | Internal category identifier |
| `categoryName` | string | Name of the current category |
| `categoryUrl` | string | Full URL of the category page |
| `description` | string | Text description of the category |
| `pagination` | object | Object containing nested fields for total results and page links |
| `products` | array | Array of objects representing individual products |
| `subcategories` | array | Array of related sub-category links |

### Field Descriptions

- **appliedFilters** (array): Contains a list of object items representing currently active search filters.
- **bannerImage** (string): The primary image URL shown at the top of the category page.
- **breadcrumbs** (null): Often null on category pages unless deeper nesting is present.
- **categoryId** (null): Unique ID used by Zappos internal systems.
- **categoryName** (string): "Men's Running Shoes" or similar display title.
- **categoryUrl** (string): The direct link to the category being scraped.
- **description** (string): Marketing copy found at the top or bottom of the page.
- **pagination** (object): Contains nested data such as `totalResults`, `totalPages`, and `nextPageUrl`.
- **products** (array): Contains a list of product objects including `productId`, `name`, `brand`, and `price`.
- **subcategories** (array): Contains a list of related filter links to narrow down the search.

### Field Details
The `products` array contains detailed objects. Each product includes `name` (string), `brand` (string), `price` (number), and `image` (string). The `pagination` object includes `currentPage` (integer) and `totalResults` (integer) to help manage multi-page crawls.

## Anti-Bot Protection

This scraper can integrate with ScrapeOps to help handle Zappos's anti-bot measures:

### Why ScrapeOps?

Zappos may employ various anti-scraping measures including:
- Rate limiting and IP blocking
- Browser fingerprinting
- CAPTCHA challenges (may occur depending on site behavior)
- JavaScript rendering requirements
- Request pattern analysis

### ScrapeOps Integration

The scraper can use ScrapeOps proxy service which may provide:

1. **Proxy Rotation**: May help distribute requests across multiple IP addresses
2. **Request Optimization**: May optimize headers and request patterns to reduce detection
3. **Retry Logic**: Built-in retry mechanism with exponential backoff

**Note**: Anti-bot measures vary by site and may change over time. CAPTCHA challenges may occur and cannot be guaranteed to be resolved automatically. Using proxies and browser automation can help reduce blocking, but effectiveness depends on the target site's specific anti-bot measures.

### Getting Started with ScrapeOps

1. Sign up for a free account at [https://scrapeops.io/app/register/ai-scraper](https://scrapeops.io/app/register/ai-scraper)
2. Get your API key from the dashboard
3. Replace `YOUR-API-KEY` in the scraper code
4. The scraper can use ScrapeOps for requests (if configured)

**Free Tier**: ScrapeOps offers a generous free tier perfect for testing and small-scale scraping.

## How It Works

The scraper uses **Axios** to send HTTP requests to the Zappos category URLs through the **ScrapeOps Proxy API**. Once the HTML content is retrieved, **Cheerio** is used to parse the DOM and extract specific data points using CSS selectors. 

The scraper follows a structured pipeline:
1. It constructs a request to the target URL via the ScrapeOps proxy.
2. It uses Cheerio to load the HTML and extract category metadata (name, filters, pagination).
3. It iterates through the product grid, extracting individual product details.
4. The `DataPipeline` class handles the extracted data, checking for duplicates and saving the results line-by-line into a `.jsonl` file to ensure efficiency and data persistence.

## Error Handling & Troubleshooting

- **403 Forbidden / 429 Too Many Requests**: This usually indicates anti-bot detection. Ensure your ScrapeOps API key is valid and that you are routing requests through the proxy.
- **Selector Mismatch**: If the `products` array is empty, Zappos may have updated their HTML structure. Inspect the page and update the CSS selectors in the `Utils` or extraction logic.
- **Timeout Errors**: For large category pages, increase the `CONFIG.timeout` value.

### Debugging

Enable detailed logging:

```javascript
// Enable debug logging
console.log('Debug mode enabled');
```

This will show:
- Request URLs and responses
- Extraction steps
- Parsing errors
- Retry attempts

### Retry Logic

The scraper includes retry logic with configurable retry attempts and exponential backoff.

## Alternative Implementations

This repository provides multiple implementations for scraping Zappos Product Category pages:

### Python Implementations

- [BeautifulSoup - Product Category](./python/BeautifulSoup/product_category/README.md)
- [Playwright - Product Category](./python/playwright/product_category/README.md)
- [Selenium - Product Category](./python/selenium/product_category/README.md)

### Node.js Implementations

- [Playwright - Product Category](./node/playwright/product_category/README.md)
- [Puppeteer - Product Category](./node/puppeteer/product_category/README.md)

### Choosing the Right Implementation

**Use BeautifulSoup/Cheerio** when:
- You need fast, lightweight scraping
- JavaScript rendering is not required
- You want minimal dependencies
- You're scraping simple HTML pages

**Use Playwright** when:
- You need modern browser automation with excellent API
- You want built-in waiting and auto-waiting features
- You need cross-browser support (Chromium, Firefox, WebKit)
- You want reliable network interception

**Use Puppeteer** when:
- You only need Chromium/Chrome support
- You want a mature, stable API
- You need Chrome DevTools Protocol features
- You prefer a smaller dependency footprint

**Use Selenium** when:
- You need maximum browser compatibility
- You're working with legacy systems
- You need WebDriver standard compliance
- You want the most widely-used framework


## Performance Considerations

### Concurrency

The scraper supports concurrent requests. See the scraper code for configuration options.

**Recommendations:**
- Start with minimal concurrency for testing
- Gradually increase based on your ScrapeOps plan limits
- Monitor for rate limiting or blocking

### Output Format

Data is saved in JSONL format (one JSON object per line):
- Efficient for large datasets
- Easy to process line-by-line
- Can be imported into databases or data processing tools
- Each line is a complete, valid JSON object

### Memory Usage

The scraper processes data incrementally:
- Products are written to file immediately after extraction
- No need to load entire dataset into memory
- Suitable for scraping large pages

## Best Practices

1. **Respect Rate Limits**: Use appropriate delays and concurrency settings
2. **Monitor ScrapeOps Usage**: Track your API usage in the ScrapeOps dashboard
3. **Handle Errors Gracefully**: Implement proper error handling and logging
4. **Validate URLs**: Ensure URLs are valid Zappos pages before scraping
5. **Update Selectors**: Zappos may change HTML structure; update selectors as needed
6. **Test Regularly**: Test scrapers regularly to catch breaking changes early

## Support & Resources

- **ScrapeOps Documentation**: [https://scrapeops.io/docs/intro/](https://scrapeops.io/docs/intro/)
- **Framework Documentation**: See framework-specific documentation
- **Example Output**: See `example-data/product_category.json` for sample data structure
- **Scraper Code**: See `scraper/zappos_scraper_product_category_v1.js` for implementation details

## License

This scraper is provided as-is for educational and commercial use. Please ensure compliance with Zappos's Terms of Service and robots.txt when using this scraper.