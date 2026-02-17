# Zappos Product Search Scraper - BeautifulSoup (Python)

This powerful Python scraper is designed to extract comprehensive product listing data from Zappos search result pages using the BeautifulSoup library. It efficiently captures product details, pricing, ratings, and pagination metadata, utilizing ScrapeOps for optimized request handling and anti-bot bypass.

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

- **breadcrumbs**: Navigation hierarchy (null if not present on search page)
- **pagination**: Object containing `currentPage`, `hasNextPage`, `nextPageUrl`, and `totalPages`
- **products**: Array of product objects including:
    - **Product Details**: Name, Brand, Product ID, and URL
    - **Pricing**: Current price (number) and Currency (e.g., USD)
    - **Ratings**: Aggregate rating value and total review count
    - **Media**: Product image URLs and alt text
    - **Availability**: Stock status and availability messages
    - **Variants**: Color options and associated swatch images
- **recommendations**: Suggested products or categories
- **relatedSearches**: List of similar search terms
- **searchMetadata**: Technical metadata regarding the search query
- **sponsoredProducts**: List of promoted items appearing in results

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
cd python/beautifulsoup/product_search
```

2. Edit the URLs in `scraper/zappos_scraper_product_search_v1.py`:

```python
# In zappos_scraper_product_search_v1.py
url = "https://www.zappos.com/search?term=kids%20shoes"
```

3. Run the scraper:

```bash
python zappos_scraper_product_search_v1.py
```

The scraper will generate a timestamped JSONL file (e.g., `Zappos_com_product_search_page_scraper_data_20260114_120000.jsonl`) containing all extracted data.

### Example Output

See `example-data/product_search.json` for a sample of the extracted data structure.

## Supported URLs

The scraper supports the following URL patterns:

- `https://www.zappos.com/search?term=[QUERY]`
- `https://www.zappos.com/[CATEGORY]-shoes/`
- `https://www.zappos.com/[BRAND]`

Examples:
- `https://www.zappos.com/search?term=kids%20shoes`
- `https://www.zappos.com/men-sneakers-athletic-shoes/CK_XARC81wHAAQLiAgMBAhg.zso`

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
| `breadcrumbs` | null | null value |
| `pagination` | object | Object containing nested fields |
| `products` | array | Array of objects |
| `recommendations` | object | Object containing nested fields |
| `relatedSearches` | array | Array of objects |
| `searchMetadata` | object | Object containing nested fields |
| `sponsoredProducts` | array | Array |

### Field Descriptions

- **breadcrumbs** (null): Currently returns null as breadcrumbs are typically handled on product detail pages.
- **pagination** (object): Contains `currentPage`, `totalPages`, and navigation links for crawling multiple pages.
- **products** (array): A list of objects representing each item found in the search results.
- **recommendations** (object): Data regarding "Customers also viewed" or similar recommendation engine outputs.
- **relatedSearches** (array): Suggestions for refining or expanding the current search.
- **searchMetadata**: Technical details about the search execution, such as result counts.
- **sponsoredProducts** (array): List of items paid for by advertisers to appear in results.

**Field Details:**
The `products` array contains nested `aggregateRating` (with `bestRating` and `reviewCount`) and `variants` (including `visibleOptions` with swatch URLs).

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

1. **Initialization**: The scraper initializes a `DataPipeline` to manage duplicates and file writing.
2. **Request Handling**: It constructs a request to Zappos via the ScrapeOps Proxy API to mask the scraper's identity.
3. **HTML Parsing**: Using BeautifulSoup, the script parses the raw HTML response. It specifically looks for JSON-LD data or specific CSS selectors that house product information.
4. **Data Extraction**: It iterates through the product grid, extracting names, prices, and IDs. It also identifies pagination links to enable multi-page scraping.
5. **Data Normalization**: Currencies are detected, and relative URLs are converted to absolute URLs using the `make_absolute_url` helper.
6. **Storage**: Extracted data is validated against the `ScrapedData` dataclass and saved to a JSONL file.

## Error Handling & Troubleshooting

- **Missing Data**: If a selector fails, the scraper defaults to `None` or an empty list to prevent the script from crashing.
- **Rate Limiting**: If you receive 403 or 429 errors, ensure your ScrapeOps API key is valid and consider increasing the retry count.
- **Selector Updates**: If Zappos updates their frontend, the scraping logic in the `BeautifulSoup` parsing section may need adjustment.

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

This repository provides multiple implementations for scraping Zappos Product Search pages:

### Python Implementations

- [Playwright - Product Search](./python/playwright/product_search/README.md)
- [Selenium - Product Search](./python/selenium/product_search/README.md)

### Node.js Implementations

- [Cheerio - Product Search](./node/cheerio-axios/product_search/README.md)
- [Playwright - Product Search](./node/playwright/product_search/README.md)
- [Puppeteer - Product Search](./node/puppeteer/product_search/README.md)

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
- **Example Output**: See `example-data/product_search.json` for sample data structure
- **Scraper Code**: See `scraper/zappos_scraper_product_search_v1.py` for implementation details

## License

This scraper is provided as-is for educational and commercial use. Please ensure compliance with Zappos's Terms of Service and robots.txt when using this scraper.