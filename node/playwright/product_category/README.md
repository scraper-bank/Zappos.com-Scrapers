# Zappos Product Category Scraper - Playwright (Node.js)

This efficient Node.js scraper is designed to extract comprehensive product listing data from Zappos category and search result pages. Utilizing the Playwright framework with stealth integration and Cheerio for high-speed parsing, it captures product details, pricing, and pagination metadata. The scraper is optimized for reliability with built-in support for ScrapeOps residential proxies to navigate anti-bot protections seamlessly.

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

- **Category Metadata**: Category name, ID, and canonical URL.
- **Product Information**: Product name, Brand, Product ID, and relative URL.
- **Pricing & Availability**: Current price, pre-discount price (if applicable), currency (USD), and stock status.
- **Visuals & Social Proof**: Product image URLs, star ratings, and total review counts.
- **Navigation Data**: Full pagination details (current page, total results, next/prev page URLs).
- **Filters**: Applied search filters and category descriptions.
- **Marketing Assets**: Banner image URLs and promotional text.

## Quick Start

### Prerequisites

- Node.js 14 or higher
- pip package manager (for Python) or npm (for Node.js)

### Installation

1. Install required dependencies:

```bash
npm install playwright cheerio
```

2. Get your ScrapeOps API key from [https://scrapeops.io/app/register/ai-scraper](https://scrapeops.io/app/register/ai-scraper)

3. Update the API key in the scraper:

```javascript
const API_KEY = "YOUR-API-KEY";
```

### Running the Scraper

1. Navigate to the scraper directory:

```bash
cd node/playwright/product_category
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

- `https://www.zappos.com/[category-name]`
- `https://www.zappos.com/men-running-shoes/CK_XARC81wEY0O4BwAEC4gIEAQIDGA.zso`
- Search result pages with query parameters: `https://www.zappos.com/filters/[params].zso?s=[sort]`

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
| `appliedFilters` | array | Array of objects containing active filter names and values |
| `bannerImage` | string | URL of the promotional banner image |
| `breadcrumbs` | null | Hierarchical navigation path (if available) |
| `categoryId` | null | Internal unique identifier for the category |
| `categoryName` | string | The human-readable name of the category |
| `categoryUrl` | string | The direct URL to the category page |
| `description` | string | Promotional or SEO description text for the category |
| `pagination` | object | Object containing current page, total results, and sibling page links |
| `products` | array | List of product objects found on the current page |
| `subcategories` | null | List of nested subcategories (if available) |

### Field Descriptions

- **appliedFilters** (array): Contains a list of object items representing the user's current selection.
- **bannerImage** (string): The source URL for the main category marketing banner.
- **breadcrumbs** (null): Placeholder for the navigational breadcrumb trail.
- **categoryId** (null): Placeholder for the specific database ID of the category.
- **categoryName** (string): e.g., "Men's Running Shoes".
- **categoryUrl** (string): The canonical link for the current category view.
- **description** (string): Includes markdown or text-based descriptions found at the top/bottom of the page.
- **pagination** (object): Contains nested data such as `totalResults` and `totalPages`.
- **products** (array): Array of objects including `name`, `brand`, `price`, and `productId`.
- **subcategories** (null): Placeholder for links to further refine the current category.

### Field Details
The `products` array contains objects with the following structure:
- `productId`: Unique Zappos ID.
- `price`: Numeric value representing the current sale price.
- `isSponsored`: Boolean indicating if the product is a paid advertisement.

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

This scraper uses **Playwright** to launch a headless browser instance, which is essential for Zappos as the site relies on JavaScript to render parts of the product grid and pricing information. 
1. **Stealth Integration**: It uses the `playwright-extra` stealth plugin to mimic human browser behavior and avoid common detection patterns.
2. **Navigation**: The script navigates to the provided category URL and waits for the product grid to load.
3. **Extraction**: Once the page is ready, the HTML content is passed to **Cheerio**. This hybrid approach allows for the robustness of a real browser with the high-speed parsing capabilities of Cheerio.
4. **Data Pipeline**: Extracted items are passed through a `DataPipeline` class which checks for duplicates and streams the results into a `.jsonl` file to ensure memory efficiency even during large crawls.

## Error Handling & Troubleshooting

- **Timeout Errors**: If the page fails to load within 180 seconds, the script will trigger a retry. You can adjust the `timeout` in the `CONFIG` object.
- **Selectors Breaking**: Zappos occasionally updates its CSS classes. If fields return `null`, check the `extractData` function and update the Cheerio selectors.
- **Rate Limiting**: If you receive 403 or 429 errors, ensure your ScrapeOps API key is active and that you are using the residential proxy configuration.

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

- [Cheerio - Product Category](./node/cheerio-axios/product_category/README.md)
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