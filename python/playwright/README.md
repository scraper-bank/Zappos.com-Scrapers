# Zappos Scrapers - Playwright (Python)

Efficiently extract product, search, and category data from Zappos using Python and Playwright. These scrapers are designed to handle dynamic content and modern web architectures with ease, providing structured data for your e-commerce analysis.

## Overview

This directory contains Python scrapers built with **Playwright**.

## Available Scrapers

- [Product Category](./product_category/README.md)
- [Product Data](./product_data/README.md)
- [Product Search](./product_search/README.md)

## Why Playwright?

Playwright is a powerful browser automation library that excels at scraping modern, JavaScript-heavy websites like Zappos. Unlike traditional HTTP clients, Playwright renders the full page in a headless browser, ensuring that all dynamically loaded content, price updates, and interactive elements are captured accurately.

**Key features and capabilities:**
- **Full JavaScript Rendering:** Effortlessly handles React-based components and lazy-loaded images/data that static scrapers might miss.
- **Headless & Headed Modes:** Run scrapers invisibly for performance or in headed mode for debugging and visual verification.
- **Auto-Wait Functionality:** Playwright automatically waits for elements to be actionable, significantly reducing flaky scripts caused by network latency.
- **High Performance:** Supports asynchronous execution, allowing for faster data collection compared to older automation tools like Selenium.
- **Browser Contexts:** Provides isolated environments for different scraping tasks, helping to manage cookies and session data efficiently.

Playwright is the ideal choice when you need to interact with the page (e.g., clicking variations or scrolling) or when the target site relies heavily on client-side rendering.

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
pip install playwright beautifulsoup4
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
- [Selenium (Python)](../selenium/README.md)

### Node.js Alternatives
- [Cheerio (Node.js)](../../node/cheerio-axios/README.md)
- [Playwright (Node.js)](../../node/playwright/README.md)
- [Puppeteer (Node.js)](../../node/puppeteer/README.md)

## Project Structure

```
playwright/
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
- **Playwright Documentation**: https://playwright.dev/
- **Example Outputs**: See `example/` folders in each scraper directory

## License

This scraper is provided as-is for educational and commercial use. Please ensure compliance with Zappos's Terms of Service and robots.txt when using these scrapers.