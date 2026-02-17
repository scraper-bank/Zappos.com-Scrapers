# Zappos Product Category Scraper - Playwright (Python)

This powerful Python scraper is designed to extract comprehensive product listing data from Zappos category pages using the Playwright framework. It efficiently handles dynamic content, pagination, and anti-bot challenges to collect structured data including product details, pricing, and category metadata. By leveraging ScrapeOps residential proxies, it ensures high reliability and scalability for large-scale e-commerce data extraction.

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

- **appliedFilters (array)**: List of active filters applied to the search (e.g., Brand, Size, Color).
- **bannerImage (string)**: URL of the promotional banner image displayed on the category page.
- **breadcrumbs (array/null)**: Navigation path leading to the current category.
- **categoryId (string)**: Unique identifier for the specific Zappos category.
- **categoryName (string)**: The human-readable name of the category (e.g., "Men's Running Shoes").
- **categoryUrl (string)**: The direct canonical URL of the category page.
- **description (string)**: Promotional text or SEO description for the category.
- **pagination (object)**: Details including current page, total pages, results per page, and next/prev page URLs.
- **products (array)**: List of product objects containing:
    - Product Name (string)
    - Brand (string)
    - Price (number)
    - Pre-discount Price (number/null)
    - Product ID (string)
    - Rating (number)
    - Review Count (number)
    - Product URL (string)
    - Image URL (string)
    - Availability status (string)
- **subcategories (array/null)**: Related sub-categories or sibling links.

## Quick Start

### Prerequisites

- Python 3.7 or higher
- pip package manager (for Python) or npm (for Node.js)

### Installation

1. Install required dependencies:

```bash
pip install playwright beautifulsoup4
```

2. Get your ScrapeOps API key from [https://scrapeops.io/app/register/ai-scraper](https://scrapeops.io/app/register/ai-scraper)

3. Update the API key in the scraper:

```python
API_KEY = "YOUR-API-KEY"
```

### Running the Scraper

1. Navigate to the scraper directory:

```bash
cd python/playwright/product_category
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

- `https://www.zappos.com/[category-name]/[category-id].zso`
- `https://www.zappos.com/[category-name]/[category-id].zso?p=[page-number]`
- `https://www.zappos.com/men-running-shoes/CK_XARC81wEY0O4BwAEC4gIEAQIDGA.zso?s=isNew%2Fdesc%2FgoLiveDate%2Fdesc%2FrecentSalesStyle%2Fdesc%2F`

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
| `appliedFilters` | array | Array of objects containing filterName and filterValue |
| `bannerImage` | string | URL of the category header image |
| `breadcrumbs` | null | Navigation hierarchy (if available) |
| `categoryId` | string | Unique Zappos internal category ID |
| `categoryName` | string | Name of the category being scraped |
| `categoryUrl` | string | Full URL of the category page |
| `description` | string | Short marketing description of the category |
| `pagination` | object | Object containing currentPage, totalPages, and result counts |
| `products` | array | Array of objects representing individual product listings |
| `subcategories` | null | List of nested sub-categories (if available) |

### Field Descriptions

- **appliedFilters** (array): Contains a list of object items representing active search facets.
- **bannerImage** (string): The primary visual asset URL for the category.
- **breadcrumbs** (null): Path of parent categories.
- **categoryId** (string): Example: CK_XARC81wEY0O4BwAEC4gIEAQIDGA.
- **categoryName** (string): Example: Men's Running Shoes.
- **categoryUrl** (string): The link to the specific category on Zappos.com.
- **description** (string): Contextual text usually found at the top or bottom of the listings.
- **pagination** (object): Contains nested data like `totalPages` and `nextPageUrl`.
- **products** (array): Contains a list of product objects with pricing and brand info.
- **subcategories** (null): List of child categories.

### Field Details
- **products**: Each item in the array includes `productId`, `price` (float), `brand`, `name`, and `availability` status.
- **pagination**: Includes `totalResults` (integer) to track the size of the category.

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

This scraper uses **Playwright** for asynchronous browser automation. 
1. **Initialization**: It launches a headless Chromium instance and applies `playwright-stealth` to minimize detection.
2. **Navigation**: It navigates to the target Zappos category URL using ScrapeOps Residential Proxies to mask the scraper's origin.
3. **Extraction**: The script uses a combination of CSS selectors and regex to extract structured data from the rendered HTML. It identifies product cards, pagination links, and filter metadata.
4. **Data Processing**: Data is cleaned (HTML tags stripped, URLs converted to absolute) and validated using Python `dataclasses`.
5. **Pipeline**: The `DataPipeline` class checks for duplicates and appends each category's data into a JSONL file, ensuring memory efficiency.

## Error Handling & Troubleshooting

- **Timeout Errors**: If the page fails to load, increase the `timeout` parameter in the `goto` function.
- **Selector Failures**: Zappos frequently updates their DOM. If fields return empty, inspect the page and update the CSS selectors in the `extract_data` function.
- **Proxy Issues**: Ensure your ScrapeOps API key is active and has remaining credits.
- **Rate Limiting**: If you receive 403 or 429 errors, increase the sleep duration between requests or use a higher-quality proxy tier.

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

- [BeautifulSoup - Product Category](./python/BeautifulSoup/product_category/README.md)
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
- **Scraper Code**: See `scraper/zappos_scraper_product_category_v1.py` for implementation details

## License

This scraper is provided as-is for educational and commercial use. Please ensure compliance with Zappos's Terms of Service and robots.txt when using this scraper.