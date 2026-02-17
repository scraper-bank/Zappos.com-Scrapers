# Zappos Product Category Scraper - BeautifulSoup (Python)

This efficient Python scraper is designed to extract comprehensive product listing data from Zappos category pages using the BeautifulSoup library. By leveraging ScrapeOps for proxy management and request optimization, it reliably captures product details, pricing, and pagination data while navigating Zappos's product catalogs.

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

- **appliedFilters**: List of active filters applied to the category (list/null)
- **bannerImage**: URL of the promotional header image (string)
- **categoryName**: The name of the current category, e.g., "Men's Running Shoes" (string)
- **categoryUrl**: The full URL of the category being scraped (string)
- **pagination**: Navigation metadata including current page, total pages, and total results (object)
- **products**: A collection of product items containing:
    - **productId**: Unique identifier for the product (string)
    - **name**: Full product title (string)
    - **brand**: Manufacturer name (string)
    - **price**: Current sale price (number)
    - **preDiscountPrice**: Original price before savings (number/null)
    - **currency**: ISO currency code, e.g., "USD" (string)
    - **availability**: Stock status (string)
    - **image**: Primary product image URL (string)
    - **url**: Direct link to the product detail page (string)
    - **rating**: Average star rating (number/optional)
    - **reviewCount**: Total number of customer reviews (number/optional)

## Quick Start

### Prerequisites

- Python 3.7 or higher
- pip package manager (for Python) or npm (for Node.js)

### Installation

1. Install required dependencies:

```bash
pip install -r requirements.txt
```

2. Get your ScrapeOps API key from [https://scrapeops.io/app/register/ai-scraper](https://scrapeops.io/app/register/ai-scraper)

3. Update the API key in the scraper:

```python
API_KEY = "YOUR-API-KEY"
```

### Running the Scraper

1. Navigate to the scraper directory:

```bash
cd python/beautifulsoup/product_category
```

2. Edit the URLs in `scraper/zappos_scraper_product_category_v1.py`:

```python
# In zappos_scraper_product_category_v1.py
url = "https://www.zappos.com/men-running-shoes/CK_XARC81wEY0O4BwAEC4gIEAQIDGA.zso"
```

3. Run the scraper:

```bash
python zappos_scraper_product_category_v1.py
```

The scraper will generate a timestamped JSONL file (e.g., `Zappos_com_product_category_page_scraper_data_20260114_120000.jsonl`) containing all extracted data.

### Example Output

See `example-data/product_category.json` for a sample of the extracted data structure.

## Supported URLs

The scraper supports the following URL patterns:

- `https://www.zappos.com`
- `https://www.zappos.com/men-running-shoes/CK_XARC81wEY0O4BwAEC4gIEAQIDGA.zso`
- `https://proxy.scrapeops.io/v1/?`
- `https://www.zappos.com/men-running-shoes/CK_XARC81wEY0O4BwAEC4gIEAQIDGA.zso?s=isNew%2Fdesc%2FgoLiveDate%2Fdesc%2FrecentSalesStyle%2Fdesc%2F`

Example URL: `https://www.zappos.com/men-running-shoes/CK_XARC81wEY0O4BwAEC4gIEAQIDGA.zso`

## Configuration

### Scraper Parameters

The scraper supports several configuration options. See the scraper code for available parameters.

### ScrapeOps Configuration

The scraper can use ScrapeOps for anti-bot protection and request optimization:

```python
# ScrapeOps proxy configuration
proxy_url = f"https://proxy.scrapeops.io/v1/?api_key={API_KEY}"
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
| `appliedFilters` | null | null value |
| `bannerImage` | string | String value |
| `categoryName` | string | String value |
| `categoryUrl` | string | String value |
| `pagination` | object | Object containing nested fields |
| `products` | array | Array of objects |

### Field Descriptions

- **appliedFilters** (null): Currently active filtering criteria (e.g., Size, Color).
- **bannerImage** (string): The URL of the promotional banner image displayed at the top of the category.
- **categoryName** (string): The human-readable name of the category (e.g., Men's Running Shoes).
- **categoryUrl** (string): The canonical URL of the category page.
- **pagination** (object): Contains `currentPage`, `nextPageUrl`, `totalPages`, and `totalResults`.
- **products** (array): A list of objects, each representing a single product in the grid.

### Field Details
- **pagination**: Includes `totalResults` (integer) representing the total number of items in the category and `totalPages` (integer) for crawl depth planning.
- **products items**: Each product object includes `productId` (string), `price` (float/integer), and `availability` (usually "in_stock").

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

The scraper follows a structured extraction pipeline:
1. **URL Preparation**: It takes a Zappos category URL and routes it through the ScrapeOps Proxy API to bypass basic IP filters.
2. **HTML Parsing**: Uses `BeautifulSoup` with the `lxml` or `html.parser` backend to locate the product grid and pagination elements.
3. **Data Extraction**:
    - It identifies the category metadata (name, banner).
    - It iterates through the product grid, extracting individual product details using CSS selectors or attributes.
    - It parses pagination info to determine if more pages need to be crawled.
4. **Data Normalization**: Includes utility functions like `detect_currency` to convert symbols to ISO codes and `make_absolute_url` to ensure all links are fully qualified.
5. **Data Persistence**: Uses a `DataPipeline` class to handle duplicate detection via hashing and saves results in JSONL format for memory efficiency.

## Error Handling & Troubleshooting

### Common Issues
- **Missing Fields**: If Zappos updates their HTML classes, selectors may return `None`. The scraper uses `dataclasses` with default values to prevent crashes.
- **Rate Limiting**: If you receive 403 or 429 errors, ensure your ScrapeOps API key is valid and consider increasing the retry count.

### Debugging

Enable detailed logging:

```python
# Enable debug logging
import logging
logging.basicConfig(level=logging.DEBUG)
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

- [Playwright - Product Category](./python/playwright/product_category/README.md)
- [Selenium - Product Category](./python/selenium/product_category/README.md)

### Node.js Implementations

- [Cheerio - Product Category](./node/cheerio-axios/product_category/README.md)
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

The scraper supports concurrent requests using `ThreadPoolExecutor`. See the scraper code for configuration options.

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
- **Scraper Code**: See `scraper/zappos_scraper_product_category_v1.py` for implementation details

## License

This scraper is provided as-is for educational and commercial use. Please ensure compliance with Zappos's Terms of Service and robots.txt when using this scraper.