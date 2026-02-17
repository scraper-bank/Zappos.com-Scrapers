# Zappos Product Data Scraper - Cheerio (Node.js)

This Node.js scraper is designed to extract comprehensive product information from Zappos. Using the lightweight and fast Cheerio library alongside Axios, it efficiently parses HTML to retrieve product details, pricing, ratings, and media. Optimized for performance, it includes built-in support for ScrapeOps to manage anti-bot protections and ensure reliable data collection at scale.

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

- **Product Identity**: Name (string), Product ID (string), and Brand (string)
- **Pricing**: Current Price (number), Pre-Discount Price (null/number), and Currency (string)
- **Ratings**: Aggregate Rating (object) including rating value, review count, and best/worst ratings
- **Media**: Images (array of objects) and Videos (array)
- **Stock & Metadata**: Availability status (string), Category (string), and Source URL (string)
- **Product Details**: Full Description (string), Features (array of strings), and Specifications (array)
- **Seller Info**: Seller details (object)
- **Identifiers**: Serial Numbers/SKUs (array of objects)
- **Reviews**: Customer review data (array)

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
cd node/cheerio-axios/product_data
```

2. Edit the URLs in `scraper/zappos_scraper_product_data_v1.js`:

```javascript
// In zappos_scraper_product_data_v1.js
const url = "https://example.com/product";
```

3. Run the scraper:

```bash
node zappos_scraper_product_data_v1.js
```

The scraper will generate a timestamped JSONL file (e.g., `Zappos_com_product_data_page_scraper_data_20260114_120000.jsonl`) containing all extracted data.

### Example Output

See `example-data/product_data.json` for a sample of the extracted data structure.

## Supported URLs

The scraper supports the following URL patterns:

- `https://www.zappos.com/p/[product-name]/product/[id]`
- `https://www.zappos.com/p/[product-name]/product/[id]/color/[color-id]`
- General Zappos product landing pages.

**Examples:**
- `https://www.zappos.com/p/bearpaw-kids-elle-little-kid-big-kid-hickory-i/product/10018757/color/832537`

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
| `aggregateRating` | object | Object containing nested fields |
| `availability` | string | String value |
| `brand` | string | String value |
| `category` | string | String value |
| `currency` | string | String value |
| `description` | string | String value |
| `features` | array | Array of strings |
| `images` | array | Array of objects |
| `name` | string | String value |
| `preDiscountPrice` | null | null value |
| `price` | number | Numeric value |
| `productId` | string | String value |
| `reviews` | array | Array |
| `seller` | object | Object containing nested fields |
| `serialNumbers` | array | Array of objects |
| `specifications` | array | Array |
| `url` | string | String value |
| `videos` | array | Array |

### Field Descriptions

- **aggregateRating** (object): Contains nested data like `ratingValue` (e.g., 4) and `reviewCount` (e.g., 82).
- **availability** (string): Current stock status (e.g., "in_stock").
- **brand** (string): The manufacturer or brand name (e.g., "Bearpaw Kids").
- **category** (string): Broad product category (e.g., "Shoes").
- **currency** (string): Three-letter currency code (e.g., "USD").
- **description** (string): Full text description of the product.
- **features** (array): List of product highlights and bullet points.
- **images** (array): List of image objects containing URLs and metadata.
- **name** (string): Full title of the product.
- **preDiscountPrice** (null): Original price before discounts (null if no discount is active).
- **price** (number): The current selling price.
- **productId** (string): Unique identifier for the product (e.g., "10018757").
- **reviews** (array): List of individual customer reviews.
- **seller** (object): Information about the merchant selling the product.
- **serialNumbers** (array): List of specific identifiers like SKUs or MPNs.
- **specifications** (array): Technical specs or sizing details.
- **url** (string): The direct URL to the product page.
- **videos** (array): List of video URLs or objects associated with the product.

### Field Details
- **aggregateRating**: Includes `bestRating`, `worstRating`, and `ratingValue`.
- **serialNumbers**: Often contains objects with `type` and `value` for SKU tracking.
- **features**: Cleaned strings extracted from the product's bulleted list.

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

This scraper uses a static extraction approach for maximum speed. It utilizes **Axios** to fetch the raw HTML of Zappos product pages through the ScrapeOps Proxy API. Once the HTML is retrieved, **Cheerio** (a fast, jQuery-like parsing library) is used to traverse the DOM.

The script targets specific CSS selectors and schema.org metadata embedded in the page to extract structured data. It includes a `DataPipeline` class that handles deduplication by checking `productId` and manages the streaming of data into a `.jsonl` file, ensuring that the scraper can handle large lists of URLs without high memory consumption.

## Error Handling & Troubleshooting

Common issues include:
- **403 Forbidden**: Usually means the anti-bot protection has flagged the request. Ensure your ScrapeOps API key is active.
- **Selector Mismatch**: Zappos may update their UI. If fields return `null`, check if the HTML classes in `extractData` need updating.
- **Timeout Errors**: Large pages or slow proxy responses can cause timeouts. Increase the `timeout` value in the `CONFIG` object.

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

This repository provides multiple implementations for scraping Zappos Product Data pages:

### Python Implementations

- [BeautifulSoup - Product Data](./python/BeautifulSoup/product_data/README.md)
- [Playwright - Product Data](./python/playwright/product_data/README.md)
- [Selenium - Product Data](./python/selenium/product_data/README.md)

### Node.js Implementations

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
- **Scraper Code**: See `scraper/zappos_scraper_product_data_v1.js` for implementation details

## License

This scraper is provided as-is for educational and commercial use. Please ensure compliance with Zappos's Terms of Service and robots.txt when using this scraper.