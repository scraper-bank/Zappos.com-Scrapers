# Zappos Product Data Scraper - BeautifulSoup (Python)

This powerful Python scraper leverages BeautifulSoup to extract comprehensive product information from Zappos.com. By utilizing the ScrapeOps Proxy API, it reliably bypasses anti-bot protections to collect structured data including pricing, descriptions, reviews, and high-resolution images for e-commerce analysis.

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

- **Product Identity**: Name (string), Product ID (string), Brand (string), and Category (string).
- **Pricing Details**: Current Price (number), Pre-Discount Price (number), and Currency (string).
- **Media**: High-resolution Images (array of objects with URLs and alt text) and Videos (array).
- **Product Specs**: Full Description (string), Key Features (array of strings), and Detailed Specifications (array of objects).
- **Social Proof**: Aggregate Ratings (object with rating values and counts) and Customer Reviews (array).
- **Inventory Status**: Availability (string) and Seller information (object).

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
cd python/beautifulsoup/product_data
```

2. Edit the URLs in `scraper/zappos_scraper_product_data_v1.py`:

```python
# In zappos_scraper_product_data_v1.py
url = "https://www.zappos.com/p/bearpaw-kids-elle-little-kid-big-kid-hickory-i/product/10018757/color/832537"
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

- `https://www.zappos.com`
- `https://proxy.scrapeops.io/v1/?`
- `https://www.zappos.com/p/bearpaw-kids-elle-little-kid-big-kid-hickory-i/product/10018757/color/832537`

Example URL: `https://proxy.scrapeops.io/v1/?`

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
| `aggregateRating` | object | Object containing nested fields (bestRating, ratingValue, reviewCount) |
| `availability` | string | Availability status (e.g., "in_stock") |
| `brand` | string | The brand name of the product |
| `category` | string | Product category (e.g., "Shoes") |
| `currency` | string | Price currency (e.g., "USD") |
| `description` | string | Full text description of the product |
| `features` | array | Array of strings highlighting key product features |
| `images` | array | Array of objects containing image URLs and alt text |
| `name` | string | Full product name |
| `preDiscountPrice` | number | Original price before any discounts |
| `price` | number | Current selling price |
| `productId` | string | Unique Zappos SKU or Product ID |
| `reviews` | array | Array of customer review objects |
| `seller` | object | Information about the merchant |
| `serialNumbers` | array | List of serial or model numbers |
| `specifications` | array | Detailed technical specs and measurements |
| `url` | string | The source URL of the product |
| `videos` | array | List of product video URLs |

### Field Descriptions

- **aggregateRating** (object): Contains nested data including ratingValue (average score) and reviewCount.
- **availability** (string): Indicates if the item is "in_stock" or "out_of_stock".
- **brand** (string): The manufacturer name, e.g., Bearpaw Kids.
- **category** (string): The high-level product group, e.g., Shoes.
- **currency** (string): Standard ISO currency code, e.g., USD.
- **description** (string): Detailed marketing and technical text about the product.
- **features** (array): Contains a list of string items such as "NeverWet® technology".
- **images** (array): Contains a list of objects with keys `url` and `alt_text`.
- **name** (string): The display title of the product.
- **preDiscountPrice** (number): The MSRP or original price.
- **price** (number): The final price the customer pays.
- **productId** (string): The internal Zappos identifier, e.g., 10018757.
- **reviews** (array): Contains detailed individual customer feedback objects.
- **seller** (object): Details regarding the entity selling the product.
- **serialNumbers** (array): List of identifiers like SKUs or MPNs.
- **specifications** (array): Key-value pairs for size, weight, and material.
- **url** (string): The direct link to the product page.
- **videos** (array): Links to hosted product videos.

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

This scraper uses the **BeautifulSoup** library in Python for fast, efficient HTML parsing. 
1. **Navigation**: It sends HTTP requests to Zappos product URLs via the ScrapeOps Proxy gateway to ensure high deliverability.
2. **Extraction**: It uses CSS selectors and regular expressions to target specific HTML elements. It is designed to extract "LD+JSON" metadata (structured data) when available, while falling back to DOM parsing for features and specifications.
3. **Data Processing**: Using Python `dataclasses`, the scraper enforces a strict schema for every product. It includes a `DataPipeline` class to handle duplicate detection (using `productId`) and incremental saving.
4. **Efficiency**: It utilizes `ThreadPoolExecutor` for concurrent requests, allowing it to scrape multiple products simultaneously without waiting for each one to finish sequentially.

## Error Handling & Troubleshooting

- **Connection Errors**: If the scraper cannot reach Zappos, ensure your ScrapeOps API key is valid and you have remaining credits.
- **Missing Fields**: Some products may lack specific data (like "preDiscountPrice"). The scraper uses `Optional` types to handle these gracefully without crashing.
- **Rate Limiting**: If you receive 429 errors, reduce the number of threads in the `ThreadPoolExecutor` or increase the retry delay.
- **Selector Breakage**: If Zappos updates their website layout, you may need to update the CSS selectors in the parsing functions.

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

- [Playwright - Product Data](./python/playwright/product_data/README.md)
- [Selenium - Product Data](./python/selenium/product_data/README.md)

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
- **Framework Documentation**: See BeautifulSoup documentation
- **Example Output**: See `example-data/product_data.json` for sample data structure
- **Scraper Code**: See `scraper/zappos_scraper_product_data_v1.py` for implementation details

## License

This scraper is provided as-is for educational and commercial use. Please ensure compliance with Zappos's Terms of Service and robots.txt when using this scraper.