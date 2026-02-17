# Zappos Product Data Scraper - Playwright (Python)

This powerful Python scraper allows you to extract comprehensive product information from Zappos using the Playwright framework. It is designed to navigate product pages, handle dynamic content, and bypass anti-bot detections using ScrapeOps residential proxies to ensure reliable data collection for e-commerce analysis.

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

- **Product Name**: Full title of the product (string)
- **Brand**: The manufacturer or brand name (string)
- **Price**: Current selling price (number)
- **Pre-Discount Price**: Original price before sales (number)
- **Product ID**: Unique identifier for the item (string)
- **Availability**: Stock status (string)
- **Aggregate Rating**: Overall rating and review count (object)
- **Description**: Detailed product narrative (string)
- **Features**: List of key product highlights (array of strings)
- **Images**: High-resolution image URLs and alt text (array of objects)
- **Reviews**: Individual customer feedback and ratings (array of objects)
- **Category**: Breadcrumb or category path (string)
- **Seller**: Information about the merchant (object)
- **Specifications**: Technical details and sizing (array)
- **Videos**: Associated product video links (array)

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
cd python/playwright/product_data
```

2. Edit the URLs in `scraper/zappos_scraper_product_data_v1.py`:

```python
# In zappos_scraper_product_data_v1.py
url = "https://www.zappos.com/p/bearpaw-kids-elle-little-kid-big-kid/product/10018757"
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

- `https://www.zappos.com/p/*/product/*` (Standard Product Pages)
- `https://www.zappos.com` (Base domain for relative links)
- `https://m.media-amazon.com/images/I/*` (Image CDN URLs)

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
| `aggregateRating` | object | Contains nested fields like ratingValue and reviewCount |
| `availability` | string | Current stock status (e.g., "in_stock") |
| `brand` | string | The brand name of the product |
| `category` | string | Product category or breadcrumb info |
| `currency` | string | Currency code (e.g., "USD") |
| `description` | string | Long-form text description of the product |
| `features` | array | Array of strings highlighting product features |
| `images` | array | Array of objects containing image URLs and alt text |
| `name` | string | The full name of the product |
| `preDiscountPrice` | number | The original price before any discounts |
| `price` | number | The current purchase price |
| `productId` | string | Unique Zappos/SKU identifier |
| `reviews` | array | Array of objects containing individual review data |
| `seller` | object | Details about the merchant selling the product |
| `serialNumbers` | array | Array of objects for specific SKU variants |
| `specifications` | array | List of technical specifications |
| `url` | string | The source URL of the product |
| `videos` | array | List of product video URLs |

### Field Descriptions

- **aggregateRating** (object): Contains nested data including `ratingValue`, `reviewCount`, `bestRating`, and `worstRating`.
- **availability** (string): Indicates if the product is currently "in_stock" or out of stock.
- **brand** (string): Example: "Bearpaw".
- **category** (string): The navigational category path.
- **currency** (string): Typically "USD" for Zappos.
- **description** (string): Full text content describing the product's materials and build.
- **features** (array): A list of key bullet points extracted from the product page.
- **images** (array): List of image objects containing `url` and `alt_text`.
- **name** (string): The specific model name of the item.
- **preDiscountPrice** (number): The MSRP or original price.
- **price** (number): The final price the customer pays.
- **productId** (string): The unique SKU or ID (e.g., "10018757").
- **reviews** (array): List of user-submitted reviews.
- **seller** (object): Information regarding the entity fulfilling the order.
- **serialNumbers** (array): List of variant identifiers.
- **specifications** (array): Technical list of product attributes.
- **url** (string): The canonical URL of the product.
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

This scraper uses **Playwright** for high-fidelity browser automation, which is essential for Zappos as the site relies on JavaScript to render price updates and product variants. 

1. **Navigation**: It launches a headless browser and uses `stealth_async` to minimize detection.
2. **Proxying**: All traffic is routed through the ScrapeOps Residential Proxy network to mimic real user behavior.
3. **Extraction**: Once the page is loaded, it uses a combination of Playwright selectors and BeautifulSoup for robust HTML parsing.
4. **Data Pipeline**: The `DataPipeline` class checks for duplicate `productId`s before appending the cleaned data to a JSONL file.
5. **JSONL Storage**: Data is saved line-by-line, ensuring that even if the process is interrupted, previously scraped data is preserved.

## Error Handling & Troubleshooting

- **Timeout Errors**: If the page fails to load, the scraper will catch `TimeoutError` and attempt a retry.
- **Selector Changes**: If Zappos updates their UI, selectors may fail. The scraper uses logging to identify which fields returned `None`.
- **Rate Limiting**: If you receive 403 or 429 status codes, ensure your ScrapeOps API key is active and consider reducing concurrency.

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
- **Framework Documentation**: See framework-specific documentation
- **Example Output**: See `example-data/product_data.json` for sample data structure
- **Scraper Code**: See `scraper/zappos_scraper_product_data_v1.py` for implementation details

## License

This scraper is provided as-is for educational and commercial use. Please ensure compliance with Zappos's Terms of Service and robots.txt when using this scraper.