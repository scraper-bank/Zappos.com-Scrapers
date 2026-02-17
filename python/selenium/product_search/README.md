# Zappos Product Search Scraper - Selenium (Python)

This SEO-friendly scraper is designed to extract comprehensive search results from Zappos using the Selenium framework and Python. It efficiently captures product details, pricing, and pagination metadata while utilizing ScrapeOps residential proxies to navigate anti-bot protections.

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

- **Breadcrumbs**: Navigation path for the current search context (null if not present).
- **Pagination**: Details including `currentPage`, `hasNextPage`, `totalPages`, and navigation URLs.
- **Products**: A list of product objects containing:
    - **Product Identification**: Name, Product ID, and Brand.
    - **Pricing**: Current price (number), pre-discount price, and currency (USD).
    - **Ratings**: Aggregate rating values and total review counts.
    - **Availability**: Stock status and specific availability messages.
    - **Media**: Product image URLs and descriptive alt text.
    - **Variants**: Color options, variant counts, and associated swatch images.
    - **Shipping & Seller**: Seller name, seller rating, and shipping cost/status.
    - **Promotions**: Coupon descriptions and discount percentages.
- **Recommendations**: Related product suggestions provided by the site.
- **Search Metadata**: Contextual information regarding the search query.
- **Sponsored Products**: List of promoted items appearing in search results.

## Quick Start

### Prerequisites

- Python 3.7 or higher
- pip package manager (for Python) or npm (for Node.js)

### Installation

1. Install required dependencies:

```bash
pip install selenium beautifulsoup4
```

2. Get your ScrapeOps API key from [https://scrapeops.io/app/register/ai-scraper](https://scrapeops.io/app/register/ai-scraper)

3. Update the API key in the scraper:

```python
API_KEY = "YOUR-API-KEY"
```

### Running the Scraper

1. Navigate to the scraper directory:

```bash
cd python/selenium/product_search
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
| `breadcrumbs` | null | Navigation path (usually null on search pages) |
| `pagination` | object | Object containing `currentPage`, `totalPages`, and `hasNextPage` status |
| `products` | array | Array of objects containing price, brand, name, and image data |
| `recommendations` | object | Object containing suggested items based on the search |
| `relatedSearches` | null | List of related search terms (if available) |
| `searchMetadata` | object | Metadata about the search query and result count |
| `sponsoredProducts` | null | Promoted items found within the search results |

### Field Descriptions

- **breadcrumbs** (null): Usually empty for general search queries.
- **pagination** (object): Contains navigation state to help automate multi-page scraping.
- **products** (array): The core data list, where each item represents a single product listing.
- **recommendations** (object): Data regarding "Customers also viewed" or similar sections.
- **relatedSearches** (null): Suggestions for alternative search terms.
- **searchMetadata** (object): Technical details about the search execution.
- **sponsoredProducts** (null): Items paid for by advertisers to appear in results.

### Field Details
The `products` array contains complex objects. Each product includes a `variants` object with `visibleOptions` (listing colors/swatches) and a `shipping` object detailing `freeShipping` status and `shippingCost`.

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

The scraper utilizes **Selenium** along with `undetected_chromedriver` to simulate a real user browsing Zappos. It navigates to the specified search URL, waits for the JavaScript-heavy elements to load, and then parses the page content. 

1. **Initialization**: It sets up a thread-local WebDriver instance configured with ScrapeOps residential proxies.
2. **Navigation**: The browser opens the Zappos search page.
3. **Extraction**: It uses a combination of Selenium's `By.CSS_SELECTOR` and BeautifulSoup to locate product containers and metadata.
4. **Data Processing**: Extracted details are mapped to a `ScrapedData` dataclass, ensuring a consistent schema.
5. **Persistence**: The DataPipeline checks for duplicates and appends valid results to a JSONL file.

## Error Handling & Troubleshooting

- **TimeoutException**: Occurs if the page takes too long to load. Ensure your internet connection is stable or increase the `WebDriverWait` timeout.
- **NoSuchElementException**: Triggered if Zappos changes their CSS classes. You may need to update selectors in the script.
- **Rate Limiting**: If you receive 403 or 429 errors, ensure your ScrapeOps API key is active and that you are using residential proxies.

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

- [BeautifulSoup - Product Search](./python/BeautifulSoup/product_search/README.md)
- [Playwright - Product Search](./python/playwright/product_search/README.md)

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
- **Example Output**: See `example-data/product_search.json` for sample data structure
- **Scraper Code**: See `scraper/zappos_scraper_product_search_v1.py` for implementation details

## License

This scraper is provided as-is for educational and commercial use. Please ensure compliance with Zappos's Terms of Service and robots.txt when using this scraper.