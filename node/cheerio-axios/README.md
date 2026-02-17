# Zappos Scrapers - Cheerio (Node.js)

Efficiently extract product information, search results, and category data from Zappos using these high-performance Node.js scrapers built with Cheerio and Axios. This suite provides a robust solution for developers looking to collect Zappos data while maintaining low resource overhead and high execution speeds.

## Overview

This directory contains Node.js scrapers built with **Cheerio**.

## Available Scrapers

- [Product Category](./product_category/README.md)
- [Product Data](./product_data/README.md)
- [Product Search](./product_search/README.md)

## Why Cheerio?

Cheerio, combined with Axios, represents the gold standard for high-performance web scraping in the Node.js ecosystem when dealing with Server-Side Rendered (SSR) content. Unlike heavy browser automation tools like Playwright or Puppeteer, Cheerio does not render a full browser instance, resulting in significantly lower CPU and memory consumption.

**Key Features and Capabilities:**
- **Incredible Speed**: By parsing raw HTML strings rather than managing a DOM tree in a browser, Cheerio is often 5-10x faster than headless browsers.
- **jQuery Syntax**: It implements a subset of core jQuery, making DOM traversal and data extraction intuitive for web developers.
- **Lightweight Footprint**: Ideal for serverless functions (AWS Lambda, Google Cloud Functions) where resource limits and cold-start times are critical.
- **Predictable Performance**: Since it doesn't execute JavaScript, it provides consistent performance for static HTML parsing.

**When to use this stack:**
This stack is best used for Zappos pages where the data is embedded directly in the initial HTML response. It is the preferred choice for large-scale data extraction tasks where cost-efficiency and speed are prioritized over the ability to interact with dynamic UI elements.

## Prerequisites

- **Node.js**: Node.js 14 or higher
- **npm**: npm
- **ScrapeOps API Key**: For anti-bot protection (free tier available)

## Installation

1. Navigate to the specific scraper directory:
```bash
cd product_category  # or product_data, product_search
```

2. Install dependencies:
```bash
npm install cheerio axios
```

3. Get your ScrapeOps API key from [https://scrapeops.io/app/register/ai-scraper](https://scrapeops.io/app/register/ai-scraper)

4. Update the API key in the scraper file:
```node
API_KEY = 'YOUR-API-KEY'
```

## Anti-Bot Protection

All scrapers can integrate with **ScrapeOps** to help handle Zappos's anti-bot measures:
- Proxy rotation (may help reduce IP blocking)
- Request header optimization (can help reduce detection)
- Rate limiting management

**Note**: Anti-bot measures vary by site and may change over time. CAPTCHA challenges may occur and cannot be guaranteed to be resolved automatically. Using proxies and browser automation can help reduce blocking, but effectiveness depends on the target site's specific anti-bot measures.

**Free Tier Available**: ScrapeOps offers a generous free tier perfect for testing and small-scale scraping.

## Output Format

All scrapers output data in **JSONL format** (one JSON object per line):
- Each line represents one product/result
- Efficient for large datasets
- Easy to process line-by-line
- Can be imported into databases or data processing tools

Example output files:
- `zappos_com_product_category_page_scraper_data_20260114_120000.jsonl`
- `zappos_com_product_page_scraper_data_20260114_120000.jsonl`
- `zappos_com_product_search_page_scraper_data_20260114_120000.jsonl`

## Alternative Implementations

This repository provides multiple implementations for different use cases:

### Node.js Alternatives
- [Playwright (Node.js)](../playwright/README.md)
- [Puppeteer (Node.js)](../puppeteer/README.md)

### Python Alternatives
- [BeautifulSoup (Python)](../../python/BeautifulSoup/README.md)
- [Selenium (Python)](../../python/selenium/README.md)
- [Playwright (Python)](../../python/playwright/README.md)

## Project Structure

```
cheerio-axios/
- product_category/
  - example-data/
    - product_category.json
  - README.md
  - scraper/
    - zappos_scraper_product_category_v1.js
- product_data/
  - example-data/
    - product_data.json
  - README.md
  - scraper/
    - zappos_scraper_product_data_v1.js
- product_search/
  - example-data/
    - product_search.json
  - README.md
  - scraper/
    - zappos_scraper_product_search_v1.js
```

## Best Practices

1. **Respect Rate Limits**: Use appropriate delays and concurrency settings
2. **Monitor ScrapeOps Usage**: Track your API usage in the ScrapeOps dashboard
3. **Handle Errors Gracefully**: Implement proper error handling and logging
4. **Validate URLs**: Ensure URLs are valid Zappos pages before scraping
5. **Update Selectors**: Zappos may change HTML structure; update selectors as needed
6. **Test Regularly**: Test scrapers regularly to catch breaking changes early
7. **Handle Missing Data**: Some products may not have all fields; handle null values appropriately

## Support & Resources

- **ScrapeOps Documentation**: [https://scrapeops.io/docs/intro/](https://scrapeops.io/docs/intro/)
- **Cheerio Documentation**: https://cheerio.js.org/
- **Example Outputs**: See `example/` folders in each scraper directory

## License

This scraper is provided as-is for educational and commercial use. Please ensure compliance with Zappos's Terms of Service and robots.txt when using these scrapers.