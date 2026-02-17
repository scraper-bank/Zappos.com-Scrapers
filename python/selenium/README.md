# Zappos Scrapers - Selenium (Python)

Automate the extraction of high-quality retail data from Zappos using Python and Selenium to bypass complex dynamic content. This suite of scrapers provides a robust solution for gathering product details, search results, and category listings from one of the world's leading footwear and apparel retailers.

## Overview

This directory contains Python scrapers built with **Selenium**.

## Available Scrapers

- [Product Category](./product_category/README.md)
- [Product Data](./product_data/README.md)
- [Product Search](./product_search/README.md)

## Why Selenium?

Selenium is an industry-standard browser automation framework that is particularly effective for scraping modern e-commerce sites like Zappos. Here is why this stack was chosen:

- **Dynamic Content Rendering**: Zappos uses JavaScript heavily to load product grids, reviews, and interactive elements. Selenium renders the full DOM, ensuring that data which is invisible to simple HTTP clients is easily accessible.
- **User Interaction Emulation**: Selenium allows the scraper to mimic human behavior, such as scrolling to trigger lazy-loading images or clicking pagination buttons, which is essential for comprehensive data collection.
- **Wait Mechanisms**: With built-in `WebDriverWait` and `ExpectedConditions`, Selenium handles asynchronous loading states gracefully, reducing the likelihood of "element not found" errors during high-latency requests.
- **Browser Parity**: By using a real browser engine (like Chrome or Firefox), Selenium ensures that the request headers and execution environment perfectly match what the website expects from a legitimate user.
- **When to use this stack**: Choose Selenium over BeautifulSoup when the target page requires JavaScript execution to display data, and choose it over Playwright if you require a mature ecosystem with extensive legacy support and high-level Python integrations.

## Prerequisites

- **Python**: Python 3.7 or higher
- **pip**: pip
- **ScrapeOps API Key**: For anti-bot protection (free tier available)

## Installation

1. Navigate to the specific scraper directory:
```bash
cd product_category  # or product_data, product_search
```

2. Install dependencies:
```bash
pip install selenium beautifulsoup4
```

3. Get your ScrapeOps API key from [https://scrapeops.io/app/register/ai-scraper](https://scrapeops.io/app/register/ai-scraper)

4. Update the API key in the scraper file:
```python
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

### Python Alternatives
- [BeautifulSoup (Python)](../BeautifulSoup/README.md)
- [Playwright (Python)](../playwright/README.md)

### Node.js Alternatives
- [Cheerio (Node.js)](../../node/cheerio-axios/README.md)
- [Playwright (Node.js)](../../node/playwright/README.md)
- [Puppeteer (Node.js)](../../node/puppeteer/README.md)

## Project Structure

```
selenium/
- product_category/
  - example-data/
    - product_category.json
  - README.md
  - scraper/
    - zappos_scraper_product_category_v1.py
- product_data/
  - example-data/
    - product_data.json
  - README.md
  - scraper/
    - zappos_scraper_product_data_v1.py
- product_search/
  - example-data/
    - product_search.json
  - README.md
  - scraper/
    - zappos_scraper_product_search_v1.py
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
- **Selenium Documentation**: https://www.selenium.dev/documentation/
- **Example Outputs**: See `example/` folders in each scraper directory

## License

This scraper is provided as-is for educational and commercial use. Please ensure compliance with Zappos's Terms of Service and robots.txt when using these scrapers.