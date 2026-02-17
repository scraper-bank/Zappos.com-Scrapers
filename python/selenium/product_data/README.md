# Zappos Product Data Scraper - Selenium (Python)

This professional-grade Python scraper is designed to extract comprehensive product information from Zappos using the Selenium framework. It features integrated anti-bot bypass capabilities via ScrapeOps, multi-threaded data extraction, and structured JSONL output, making it ideal for e-commerce market analysis and competitive price monitoring.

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

- **Product Identity**: Name (string), Product ID (string), Brand (string), and Category (string)
- **Pricing**: Current Price (number), Pre-discount Price (number), and Currency (string)
- **Availability**: Stock status (string)
- **Content**: Full product description (string) and bulleted features (array of strings)
- **Media**: Product images (array of objects) and videos (array)
- **Ratings & Reviews**: Aggregate rating details (object) and individual customer reviews (array)
- **Technical Specs**: Specifications (array of objects), Serial numbers (array), and Seller information (object)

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
cd python/selenium/product_data
```

2. Edit the URLs in `scraper/zappos_scraper_product_data_v1.py`:

```python
# In zappos_scraper_product_data_v1.py
url = "https://www.zappos.com/p/elle-little-kid-big-kid/product/10018757/color/832537"
```

3. Run the scraper:

```bash
python zappos_scraper_product_data_v1.py
```

The scraper will generate a timestamped JSONL file (e.g., `Zappos_com_product_data_page_scraper_data_20260114_120000.jsonl`) containing all extracted data.

### Example Output

See `example-data/product_data.json` for a sample of the extracted data structure.

## Supported URLs

The scraper supports the following URL patterns:

- `https://www.zappos.com/p/{product-slug}/product/{product-id}/color/{color-id}`
- General Zappos product landing pages: `https://www.zappos.com`
- Direct product links following the `/p/` path structure.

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
| `aggregateRating` | object | Object containing nested fields |
| `availability` | string | String value |
| `brand` | string | String value |
| `category` | string | String value |
| `currency` | string | String value |
| `description` | string | String value |
| `features` | array | Array of strings |
| `images` | array | Array of objects |
| `name` | string | String value |
| `preDiscountPrice` | number | Numeric value |
| `price` | number | Numeric value |
| `productId` | string | String value |
| `reviews` | array | Array of objects |
| `seller` | object | Object containing nested fields |
| `serialNumbers` | array | Array of objects |
| `specifications` | array | Array of objects |
| `url` | string | String value |
| `videos` | array | Array |

### Field Descriptions

- **aggregateRating** (object): Contains nested data such as `ratingValue`, `reviewCount`, and `bestRating`.
- **availability** (string): Current stock status, e.g., `in_stock`.
- **brand** (string): The manufacturer or brand name (e.g., Bearpaw Kids).
- **category** (string): The high-level product category (e.g., Shoes).
- **currency** (string): The currency code (e.g., USD).
- **description** (string): Full text description of the product.
- **features** (array): Contains a list of string items highlighting specific product benefits.
- **images** (array): Contains a list of object items with image URLs and metadata.
- **name** (string): The full title of the product.
- **preDiscountPrice** (number): The original price before any sales or discounts.
- **price** (number): The current selling price.
- **productId** (string): Unique identifier for the product (e.g., 10018757).
- **reviews** (array): Contains a list of object items representing individual customer feedback.
- **seller** (object): Details about the merchant providing the item.
- **serialNumbers** (array): List of identifiers like SKUs or UPCs.
- **specifications** (array): Key-value pairs of technical details.
- **url** (string): The direct source link of the scraped product.
- **videos** (array): List of product video URLs or metadata.

### Field Details
- **aggregateRating**: Includes `ratingValue` (float), `reviewCount` (integer), `bestRating` (5), and `worstRating` (1).
- **images**: Array of objects typically containing `url` and `altText`.
- **seller**: Nested object usually containing `name` and `rating`.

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

This scraper utilizes **Selenium** with **undetected-chromedriver** to mimic real user behavior, which is essential for Zappos as it heavily relies on JavaScript for rendering product details and pricing. 

1. **Initialization**: It sets up a `DataPipeline` to manage duplicates and handles thread-local storage for WebDriver instances to support concurrent scraping.
2. **Navigation**: The scraper uses Selenium to navigate to the provided Zappos URL, leveraging `selenium-wire` to route traffic through ScrapeOps residential proxies.
3. **Extraction**: It uses `WebDriverWait` to ensure elements like pricing and descriptions are fully loaded. Data is extracted using CSS selectors and XPath, then mapped into a `ScrapedData` dataclass.
4. **Processing**: The script cleans numeric values (prices) and organizes nested structures like ratings and specifications.
5. **Storage**: Extracted items are immediately serialized to a JSONL file to ensure data safety even if the process is interrupted.

## Error Handling & Troubleshooting

- **Timeout Errors**: If a page fails to load, the scraper uses `TimeoutException` handling to log the error and move to the next URL or retry.
- **Missing Elements**: Uses `NoSuchElementException` checks to ensure that if a product lacks a specific field (like `preDiscountPrice`), the scraper doesn't crash.
- **Duplicate Prevention**: The `DataPipeline` class maintains a set of seen URLs to prevent redundant processing.
- **Rate Limiting**: If the site detects scraping, the ScrapeOps residential proxy automatically rotates the IP to attempt a successful request.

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

This repository provides multiple implementations for scraping Zappos Product Data pages:

### Python Implementations

- [BeautifulSoup - Product Data](./python/BeautifulSoup/product_data/README.md)
- [Playwright - Product Data](./python/playwright/product_data/README.md)

### Node.js Implementations

- [Cheerio - Product Data](./node/cheerio-axios/product_data/README.md)
- [Playwright - Product Data](./node/playwright/product_data/README.md)
- [Puppeteer - Product Data](./node/puppeteer/product_data/README.md)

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
- **Example Output**: See `example-data/product_data.json` for sample data structure
- **Scraper Code**: See `scraper/zappos_scraper_product_data_v1.py` for implementation details

## License

This scraper is provided as-is for educational and commercial use. Please ensure compliance with Zappos's Terms of Service and robots.txt when using this scraper.