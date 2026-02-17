# Zappos Product Category Scraper - Selenium (Python)

This Python-based scraper is designed to extract comprehensive product listing data from Zappos category pages using Selenium. It leverages the ScrapeOps Residential Proxy aggregator to bypass anti-bot detections, allowing you to collect product details, pricing, ratings, and pagination metadata efficiently.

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

- **appliedFilters (array)**: List of active filters applied to the search (e.g., Brand, Size, Gender).
- **bannerImage**: URL of the category's hero or promotional banner image.
- **breadcrumbs**: Navigation path tracking the category hierarchy.
- **categoryId**: Unique identifier for the specific category.
- **categoryName**: The human-readable name of the category (e.g., "Men's Running Shoes").
- **categoryUrl**: The canonical URL of the category being scraped.
- **description**: Short SEO or marketing description of the category.
- **pagination (object)**: Includes current page, total pages, total results, and next/previous page URLs.
- **products (array)**: Detailed list of products including name, brand, price, rating, review count, and product URL.
- **subcategories**: Related sub-categories listed within the current view.

## Quick Start

### Prerequisites

- Python 3.7 or higher
- pip package manager (for Python) or npm (for Node.js)

### Installation

1. Install required dependencies:

```bash
pip install selenium beautifulsoup4 undetected-chromedriver selenium-wire
```

2. Get your ScrapeOps API key from [https://scrapeops.io/app/register/ai-scraper](https://scrapeops.io/app/register/ai-scraper)

3. Update the API key in the scraper:

```python
API_KEY = "YOUR-API-KEY"
```

### Running the Scraper

1. Navigate to the scraper directory:

```bash
cd python/selenium/product_category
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

The scraper supports the following Zappos URL patterns:

- `https://www.zappos.com/{category-name}/{slug}.zso`
- `https://www.zappos.com/men-running-shoes/CK_XARC81wEY0O4BwAEC4gIEAQIDGA.zso`
- `https://www.zappos.com/men-running-shoes/CK_XARC81wEY0O4BwAEC4gIEAQIDGA.zso?s=isNew%2Fdesc%2FgoLiveDate%2Fdesc%2FrecentSalesStyle%2Fdesc%2F`

## Configuration

### Scraper Parameters

The scraper supports several configuration options. See the scraper code for available parameters.

### ScrapeOps Configuration

The scraper can use ScrapeOps for anti-bot protection and request optimization:

```python
# ScrapeOps Residential Proxy Configuration
PROXY_CONFIG = {
    'proxy': {
        'http': f'http://scrapeops:{API_KEY}@residential-proxy.scrapeops.io:8181',
        'https': f'http://scrapeops:{API_KEY}@residential-proxy.scrapeops.io:8181',
        'no_proxy': 'localhost:127.0.0.1'
    }
}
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
| `appliedFilters` | array | Array of objects representing active category filters |
| `bannerImage` | string | URL string for the category banner |
| `breadcrumbs` | null | Navigation hierarchy (if available) |
| `categoryId` | null | Internal category identifier |
| `categoryName` | string | Name of the category |
| `categoryUrl` | string | Full URL of the category page |
| `description` | string | Category marketing description |
| `pagination` | object | Object containing page numbers and navigation links |
| `products` | array | Array of product objects found on the page |
| `subcategories` | null | Nested sub-category links |

### Field Descriptions

- **appliedFilters** (array): Contains a list of object items (filterName and filterValue)
- **bannerImage** (string): The primary image URL for the category header
- **breadcrumbs** (null): Placeholder for hierarchical navigation links
- **categoryId** (null): Unique ID used by Zappos internally
- **categoryName** (string): e.g., "Men's Running Shoes"
- **categoryUrl** (string): The direct link to the scraped results
- **description** (string): Short text summary of the product selection
- **pagination** (object): Contains `currentPage`, `totalPages`, and `nextPageUrl`
- **products** (array): List of items including `price`, `brand`, `rating`, and `productId`
- **subcategories** (null): List of related child categories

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

This scraper uses **Selenium** with `undetected-chromedriver` to simulate a real user session. It navigates to a Zappos category URL and waits for the JavaScript-heavy elements to render. 

1. **Initialization**: It sets up a WebDriver instance using `selenium-wire` to route traffic through ScrapeOps Residential Proxies.
2. **Navigation**: The browser loads the target URL, handling any initial redirects.
3. **Extraction**: Once the page is loaded, it uses CSS selectors and `BeautifulSoup` to parse the DOM for product information, pagination links, and category metadata.
4. **Data Processing**: Scraped items are validated against a `DataPipeline` to prevent duplicates and then saved incrementally to a JSONL file.
5. **Concurrency**: The script utilizes `ThreadPoolExecutor` to handle multiple pages simultaneously if configured, significantly increasing throughput.

## Error Handling & Troubleshooting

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

### Common Issues
- **TimeoutException**: Zappos may take time to load or your proxy might be slow. Increase the `WebDriverWait` duration.
- **StaleElementReferenceException**: Occurs if the page updates while Selenium is reading it. The scraper includes basic logic to catch and retry these.
- **Rate Limiting**: If you see frequent 403 or 429 errors, ensure your ScrapeOps API key is active and you are using residential proxies.

## Alternative Implementations

This repository provides multiple implementations for scraping Zappos Product Category pages:

### Python Implementations

- [BeautifulSoup - Product Category](./python/BeautifulSoup/product_category/README.md)
- [Playwright - Product Category](./python/playwright/product_category/README.md)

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

The scraper supports concurrent requests. See the scraper code for configuration options.

**Recommendations:**
- Start with minimal concurrency (2-5 threads) for testing
- Gradually increase based on your ScrapeOps plan limits
- Monitor for rate limiting or blocking

### Output Format

Data is saved in JSONL format (one JSON object per line):
- Efficient for large datasets
- Easy to process line-by-line
- Can be imported into databases or data processing tools
- Each line is a complete, valid JSON object

## Best Practices

1. **Respect Rate Limits**: Use appropriate delays and concurrency settings
2. **Monitor ScrapeOps Usage**: Track your API usage in the ScrapeOps dashboard
3. **Handle Errors Gracefully**: Implement proper error handling and logging
4. **Validate URLs**: Ensure URLs are valid Zappos pages before scraping
5. **Update Selectors**: Zappos may change HTML structure; update selectors as needed
6. **Test Regularly**: Test scrapers regularly to catch breaking changes early

## Support & Resources

- **ScrapeOps Documentation**: [https://scrapeops.io/docs/intro/](https://scrapeops.io/docs/intro/)
- **Framework Documentation**: [Selenium Documentation](https://www.selenium.dev/documentation/)
- **Example Output**: See `example-data/product_category.json` for sample data structure
- **Scraper Code**: See `scraper/zappos_scraper_product_category_v1.py` for implementation details

## License

This scraper is provided as-is for educational and commercial use. Please ensure compliance with Zappos's Terms of Service and robots.txt when using this scraper.