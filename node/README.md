# Zappos Scrapers - Node.js

[![Node.js](https://img.shields.io/badge/Node.js-14+-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](../LICENSE)
[![ScrapeOps](https://img.shields.io/badge/ScrapeOps-Integrated-orange.svg)](https://scrapeops.io)

Efficient Node.js web scrapers for Zappos.com using Cheerio, Playwright, and Puppeteer to extract product data, search results, and category listings.

This repository provides a robust suite of Node.js-based scraping tools specifically designed for Zappos. Utilizing industry-standard frameworks like Cheerio for high-speed HTTP requests and Playwright/Puppeteer for full browser automation, these scrapers allow you to reliably extract comprehensive e-commerce data while managing anti-bot challenges.

## 📊 What Data You Can Scrape

These Node.js scrapers extract data from Zappos.com:

*   **Product Data**: Extract detailed information from individual product pages, including SKU, brand, price, descriptions, and available sizes/colors.
*   **Product Search**: Scrape search result pages to gather product rankings, names, and thumbnail details based on specific keywords.
*   **Product Category**: Collect listings from specific category pages (e.g., "Men's Running Shoes") to monitor inventory and pricing trends across departments.

## 📁 Scraper Structure

Each scraper type in the Zappos repository follows this structure:

```
{framework}/
├── product_data/
│   ├── scraper/
│   │   └── zappos_scraper_product_v1.js
│   ├── example/
│   │   └── product.json
│   └── README.md
├── product_search/
│   ├── scraper/
│   │   └── zappos_scraper_product_search_v1.js
│   ├── example/
│   │   └── product_search.json
│   └── README.md
├── product_category/
│   ├── scraper/
│   │   └── zappos_scraper_product_category_v1.js
│   ├── example/
│   │   └── product_category.json
│   └── README.md
├── reviews/          # Coming soon
└── sellers/          # Coming soon
```

Each scraper directory contains:
- `scraper/` - Implementation files
- `example/` - Sample JSON output files
- `README.md` - Detailed documentation for that scraper

## 🚀 Features

- **Multiple Framework Support**: Cheerio (cheerio-axios), Playwright, and Puppeteer
- **Production-Ready**: Battle-tested scrapers with error handling and retry logic
- **Anti-Bot Protection**: Optional ScrapeOps support that may help with proxy rotation and request optimization
- **Comprehensive Data Extraction**: Product data, search results, and category listings
- **JSONL Output Format**: Efficient, line-by-line JSON output for easy processing
- **Well-Documented**: Detailed READMEs for each scraper with examples and troubleshooting
- **Active Maintenance**: Regular updates to handle Zappos's changing HTML structure

## 📋 Requirements

- **Node.js**: Node.js 14 or higher
- **npm**: npm
- **ScrapeOps API Key**: Free tier available at [https://scrapeops.io/app/register/ai-scraper](https://scrapeops.io/app/register/ai-scraper)
- **Virtual Environment** (recommended): For dependency isolation

## 🎯 Quick Start

1. **Choose a framework** based on your needs (see comparison below)
2. **Navigate to the framework directory** and follow its README for setup
3. **Get your ScrapeOps API key** from [https://scrapeops.io/app/register/ai-scraper](https://scrapeops.io/app/register/ai-scraper)

For framework-specific setup and usage, see:
- [Cheerio](./cheerio-axios/README.md)
- [Playwright](./playwright/README.md)
- [Puppeteer](./puppeteer/README.md)

## 📚 Supported Frameworks

| Framework | Type | Best For | Performance | Complexity | JavaScript Support |
|-----------|------|----------|-------------|------------|-------------------|
| Cheerio | HTTP Library | Static content, high speed | Very Fast | Easy | No |
| Playwright | Browser | Modern SPAs, complex interactions | Medium | Medium | Yes |
| Puppeteer | Browser | Full page rendering, screenshots | Medium | Medium | Yes |

### Framework Documentation

- **Cheerio**: [README](./cheerio-axios/README.md) | [Official Docs](https://cheerio.js.org/)
- **Playwright**: [README](./playwright/README.md) | [Official Docs](https://playwright.dev/)
- **Puppeteer**: [README](./puppeteer/README.md) | [Official Docs](https://pptr.dev/)

## 🛡️ Anti-Bot Protection

All scrapers can integrate with **ScrapeOps** to help handle Zappos's anti-bot measures:

- **Proxy Rotation**: May help distribute requests across multiple IP addresses
- **Request Header Optimization**: May optimize headers to reduce detection
- **Rate Limiting Management**: Built-in rate limiting and retry logic

**Note**: Anti-bot measures vary by site and may change over time. CAPTCHA challenges may occur and cannot be guaranteed to be resolved automatically. Using proxies and browser automation can help reduce blocking, but effectiveness depends on the target site's specific anti-bot measures.

**Free Tier Available**: ScrapeOps offers a generous free tier perfect for testing and small-scale scraping.

Get your API key at [https://scrapeops.io/app/register/ai-scraper](https://scrapeops.io/app/register/ai-scraper)

## 📦 Output Format

All scrapers output data in **JSONL format** (one JSON object per line):

- **Efficient**: Each line is a complete JSON object
- **Streamable**: Process line-by-line without loading entire file
- **Database-Friendly**: Easy to import into databases
- **Large Dataset Support**: Handles millions of records efficiently

Example output file: `zappos_com_product_page_scraper_data_20260114_120000.jsonl`

## 🤔 Choosing the Right Framework

Choosing the right tool depends on your specific requirements for speed and data depth:

- **Use Cheerio (cheerio-axios)** if you need maximum performance and the data is available in the initial HTML source. It is lightweight and ideal for scraping thousands of pages quickly.
- **Use Playwright or Puppeteer** if Zappos implements heavy client-side rendering or if you need to interact with the page (clicking, scrolling) to reveal data like price variations or reviews.
- **Performance vs. Capability**: Browser-based scrapers (Playwright/Puppeteer) consume significantly more RAM and CPU. Only use them if the static HTTP approach (Cheerio) is blocked or fails to load the required data.
- **Language Consideration**: Node.js is excellent for asynchronous scraping, allowing you to handle multiple requests concurrently with ease compared to synchronous environments.

## ⚠️ Common Issues & Solutions

- **Installation Problems**: Ensure you have the correct Node.js version. For Playwright/Puppeteer, remember to run `npx playwright install` or ensure Puppeteer's bundled Chromium downloads correctly.
- **Dependency Conflicts**: Use a `package-lock.json` and clean `node_modules` if you encounter version mismatches between Axios and Cheerio.
- **Anti-bot Blocking**: Zappos may return 403 Forbidden or 429 Too Many Requests. Integrate ScrapeOps with proxy rotation to mitigate this.
- **Selector Changes**: E-commerce sites frequently update their CSS classes. If data returns as `null`, verify the selectors in the `scraper/` folder against the live site.
- **Memory Leaks**: When using Puppeteer or Playwright, always ensure `browser.close()` is called in a `finally` block to prevent orphaned browser processes.

## 🔗 Alternative Implementations

This repository also provides Python implementations:

- [Python Scrapers](../python/README.md)

## 📖 Best Practices

1. **Use Virtual Environments**: Isolate dependencies per project
2. **Respect Rate Limits**: Use appropriate delays and concurrency settings
3. **Monitor ScrapeOps Usage**: Track your API usage in the ScrapeOps dashboard
4. **Handle Errors Gracefully**: Implement proper error handling and logging
5. **Validate URLs**: Ensure URLs are valid Zappos pages before scraping
6. **Update Selectors Regularly**: Zappos may change HTML structure
7. **Test Regularly**: Test scrapers regularly to catch breaking changes early
8. **Handle Missing Data**: Some products may not have all fields; handle null values appropriately
9. **Browser Management**: For browser automation, ensure proper cleanup and resource management
10. **Use JSONL Format**: Efficient for large datasets and streaming processing

## 📚 Resources & Documentation

### Framework Documentation
- **Cheerio**: [https://cheerio.js.org/](https://cheerio.js.org/)
- **Playwright**: [https://playwright.dev/](https://playwright.dev/)
- **Puppeteer**: [https://pptr.dev/](https://pptr.dev/)

### External Resources
- **ScrapeOps Documentation**: [https://scrapeops.io/docs/intro/](https://scrapeops.io/docs/intro/)
- **Node.js Documentation**: https://nodejs.org/docs/

### Project Resources
- **Root README**: [../README.md](../README.md) - Overview of all implementations
- **Framework READMEs**: See individual framework directories for specific guides
- **Scraper READMEs**: See individual scraper directories for detailed documentation

## ⚖️ License

This scraper is provided as-is for educational and commercial use. Please ensure compliance with Zappos's Terms of Service and robots.txt when using these scrapers.

See [LICENSE](../LICENSE) for full license details.

## ⚠️ Disclaimer

This software is provided for educational and commercial purposes. Users are responsible for ensuring their use complies with:

- Zappos's Terms of Service
- Zappos's robots.txt
- Applicable laws and regulations
- Rate limiting and respectful scraping practices

The authors and contributors are not responsible for any misuse of this software.